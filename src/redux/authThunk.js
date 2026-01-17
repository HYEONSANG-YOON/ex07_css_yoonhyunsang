export const fetchMemberListThunk = createAsyncThunk(
    "member/fetchList",
    async () => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return data_set;
    }
);
