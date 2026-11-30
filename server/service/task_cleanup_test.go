package service

import (
	"context"
	"slices"
	"testing"

	"github.com/amir-zouerami/campfire/server/domain"
	"github.com/amir-zouerami/campfire/server/store"
)

type recordingDeletes struct {
	store.TaskStore
	got []store.DeleteTasksParams
}

func (r *recordingDeletes) DeleteTasks(_ context.Context, params store.DeleteTasksParams) (int, error) {
	r.got = append(r.got, params)
	return 1, nil
}

func TestDeleteMyTasksOnlyEverTargetsTheActor(t *testing.T) {
	tasks := &recordingDeletes{}
	service := NewTaskService(fakeWorkspaces{}, tasks)

	result, err := service.DeleteMyTasks(context.Background(), DeleteMyTasksInput{
		ActorUserID: " me ",
		WorkspaceID: "w",
		TaskIDs:     []string{"a", " b ", "a", ""},
	})
	if err != nil {
		t.Fatal(err)
	}

	if result.Deleted != 1 || result.Kept != 1 {
		t.Errorf("result = %+v, want 1 deleted and 1 kept", result)
	}
	got := tasks.got[0]
	if got.UserID != "me" || got.WorkspaceID != "w" || got.IncludeTimeLogged {
		t.Errorf("params = %+v", got)
	}
	if !slices.Equal(got.TaskIDs, []domain.ID{"a", "b"}) {
		t.Errorf("ids = %v, want trimmed and de-duplicated", got.TaskIDs)
	}
}

func TestDeleteMyTasksRejectsEmptyAndAnonymousRequests(t *testing.T) {
	tasks := &recordingDeletes{}
	service := NewTaskService(fakeWorkspaces{}, tasks)

	for name, input := range map[string]DeleteMyTasksInput{
		"anonymous": {WorkspaceID: "w", TaskIDs: []string{"a"}},
		"no ids":    {ActorUserID: "me", WorkspaceID: "w", TaskIDs: []string{" "}},
	} {
		if _, err := service.DeleteMyTasks(context.Background(), input); err == nil {
			t.Errorf("%s: want an error", name)
		}
	}
	if len(tasks.got) != 0 {
		t.Errorf("store was called: %+v", tasks.got)
	}
}
