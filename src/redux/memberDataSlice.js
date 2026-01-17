import { createSlice } from "@reduxjs/toolkit";
import { memberListThunk, memberDetailThunk, memberDeleteThunk, memberUpdateThunk } from "../service/authThunk";

const initialState = {
    list: [],
    detail: null,
    loading: false,
    error: null
};

const memberDataSlice = createSlice({
    name: "member",
    initialState,
    extraReducers: (builder) => {
        builder
            // 회원 목록
            .addCase(memberListThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(memberListThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(memberListThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // 회원 상세
            .addCase(memberDetailThunk.pending, (state) => {
                state.loading = true;
                state.detail = null;
            })
            .addCase(memberDetailThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.detail = action.payload;
            })
            .addCase(memberDetailThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // 회원 삭제
            .addCase(memberDeleteThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(memberDeleteThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.list = state.list.filter(member => member.username !== action.payload);
                state.detail = null;
            })
            .addCase(memberDeleteThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
            builder
            // 회원 수정
            .addCase(memberUpdateThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
            })
            .addCase(memberUpdateThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.detail = action.payload; // 수정 후 detail 갱신
            })
            .addCase(memberUpdateThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export default memberDataSlice.reducer;
