enum Action {
    CHANGE_PASSWORD, EDIT_PROFILE, DEFAULT
}
let action: Action;
action = Action.CHANGE_PASSWORD;
action = Action.EDIT_PROFILE;
//action = 42;
action = Action.DEFAULT;
console.log(action);
let value = Action[2];
console.log(value);

enum Actions {
    CHANGE_PASSWORD = 'change-password', EDIT_PROFILE = 'edit profile', DEFAULT = 'noop'
}

let action1 = Actions.CHANGE_PASSWORD;
console.log(action1);























