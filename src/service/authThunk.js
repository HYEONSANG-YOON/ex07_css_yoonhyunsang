import { createAsyncThunk } from "@reduxjs/toolkit"

let data_set = [
    {username:"aaa",password:"aaa",role:"USER"},
    {username:"bbb",password:"bbb",role:"USER"},
    {username:"ccc",password:"ccc",role:"USER"}
]

// ----------------------------
// 1️⃣ 로그인 Thunk
// ----------------------------

export const loginThunk = createAsyncThunk(
    "loginThunk",
    async (user) => {
        const data = data_set.filter(data => data.username === user.username)[0]
        let result = 1;
        if( data?.password === user.password )
            result= 0;
        return {result,username:user.username}; //성공 0, 실패 1
    }
);

// ----------------------------
// 2️⃣ 회원가입 Thunk
// ----------------------------
export const registerThunk = createAsyncThunk(
    "auth/registerThunk",
    async ({ username, password, role }) => {
        const exists = data_set.some(u => u.username === username );
        if (exists) {
            return { result: 1, message: "이미 존재하는 아이디입니다."};
        }
        data_set.push({ username, password, role: "USER"});
        return { result: 0, username, role };
    }
);

// ----------------------------
// 3️⃣ 회원목록 Thunk
// ----------------------------
export const memberListThunk = createAsyncThunk(
    "member/memberListThunk",
    async () => {
        return data_set.map(({ password, ...rest }) => rest);
    }
);
// ----------------------------
// 4️⃣ 회원 상세 Thunk
// ----------------------------
export const memberDetailThunk = createAsyncThunk(
    "member/memberDetailThunk",
    async (username) => {
        const member = data_set.find(u => u.username === username);

        if (!member) {
            throw new Error("회원이 존재하지 않습니다.");
        }

        return member;
    }
);
// ----------------------------
// 5️⃣ 회원 삭제 Thunk
// ----------------------------
export const memberDeleteThunk = createAsyncThunk(
    "member/memberDeleteThunk",
    async (username) => {
        const index = data_set.findIndex(u => u.username === username);
        if (index === -1) {
            throw new Error("회원이 존재하지 않습니다.");
        }
        data_set.splice(index, 1); // 배열에서 삭제
        return username;
    }
);
// ----------------------------
// 6️⃣ 회원 수정 Thunk
// ----------------------------
export const memberUpdateThunk = createAsyncThunk(
    "member/memberUpdateThunk",
    async ({ username, password, role }) => {
        const index = data_set.findIndex(u => u.username === username);
        if (index === -1) throw new Error("회원이 존재하지 않습니다.");

        data_set[index] = { username, password, role };
        return data_set[index];
    }
);

