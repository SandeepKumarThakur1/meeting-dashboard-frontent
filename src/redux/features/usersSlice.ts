import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "@/types/UserType";

interface UsersState {
    list: User[];
}

const initialState: UsersState = {
    list : [
        { id: 1, name: "Alice", email: "alice@example.com", number: '8754124587' },
        { id: 2, name: "Bob", email: "bob@example.com", number: '8754124587' },
        { id: 3, name: "Charlie", email: "charlie@example.com", number: '8754124587' },
        { id: 4, name: "David", email: "david@example.com", number: '8754124587' },
        { id: 5, name: "Eva", email: "eva@example.com", number: '8754124587' },
        { id: 6, name: "Frank", email: "frank@example.com", number: '8754124587' },
        { id: 7, name: "Grace", email: "grace@example.com", number: '8754124587' },
        { id: 8, name: "Hannah", email: "hannah@example.com", number: '8754124587' },
        { id: 9, name: "Ian", email: "ian@example.com", number: '8754124587' },
        { id: 10, name: "Julia", email: "julia@example.com", number: '8754124587' },
        { id: 11, name: "Kevin", email: "kevin@example.com", number: '8754124587' },
        { id: 12, name: "Laura", email: "laura@example.com", number: '8754124587' },
        { id: 13, name: "Mike", email: "mike@example.com", number: '8754124587' },
        { id: 14, name: "Nina", email: "nina@example.com", number: '8754124587' },
        { id: 15, name: "Oscar", email: "oscar@example.com", number: '8754124587' },
        { id: 16, name: "Pam", email: "pam@example.com", number: '8754124587' },
        { id: 17, name: "Quinn", email: "quinn@example.com", number: '8754124587' },
        { id: 18, name: "Rachel", email: "rachel@example.com", number: '8754124587' },
        { id: 19, name: "Steve", email: "steve@example.com", number: '8754124587' },
        { id: 20, name: "Tina", email: "tina@example.com", number: '8754124587' },
    ]
};

const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        addUser: (state, action: PayloadAction<User>) => {
            state.list.push(action.payload);
        },
        updateUser: (state, action: PayloadAction<User>) => {
            const index = state.list.findIndex(
                (u) => u.id === action.payload.id
            );
            if (index !== -1) {
                state.list[index] = { ...action.payload };
            }
        },
        deleteUser: (state, action: PayloadAction<number>) => {
            state.list = state.list.filter((u) => u.id !== action.payload);
        },
    },
});

export const { addUser, updateUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
