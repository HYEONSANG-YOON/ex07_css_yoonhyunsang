import { useState, useEffect } from "react";  // 🔹 useState 추가
import { useParams, Navigate, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import HeaderCom from "../components/common/HeaderCom";
import { memberDetailThunk, memberDeleteThunk, memberUpdateThunk } from "../service/authThunk";

const MemberDetailCon = () => {
    const { username } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
    const detail = useSelector(state => state.member.detail);
    const loading = useSelector(state => state.member.loading);
    const error = useSelector(state => state.member.error);

    const [isEditing, setIsEditing] = useState(false);
    const [editPassword, setEditPassword] = useState("");
    const [editRole, setEditRole] = useState("");

    useEffect(() => {
        if (isLoggedIn) {
            dispatch(memberDetailThunk(username));
        }
    }, [dispatch, username, isLoggedIn]);

    useEffect(() => {
        if (detail) {
            setEditPassword(detail.password);
            setEditRole(detail.role);
        }
    }, [detail]);

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    const handleDelete = () => {
        if (window.confirm("정말 삭제하시겠습니까?")) {
            dispatch(memberDeleteThunk(username))
                .unwrap()
                .then(() => {
                    alert("회원이 삭제되었습니다.");
                    navigate("/list");
                })
                .catch(err => alert(err.message));
        }
    };

    const handleUpdate = () => {
        dispatch(memberUpdateThunk({ username, password: editPassword, role: editRole }))
            .unwrap()
            .then(() => {
                alert("회원 정보가 수정되었습니다.");
                setIsEditing(false);
                dispatch(memberDetailThunk(username)); 
            })
            .catch(err => alert(err.message));
    };

    return (
        <>
            <HeaderCom />
            <div style={{ width: "400px", margin: "50px auto", paddingTop: "100px" }}>
                <h2>개인 정보</h2>

                {loading && <p>로딩중...</p>}   
                {error && <p style={{ color: "red" }}>{error}</p>}

                {detail && (
                    <div>
                        <p>username: {detail.username}</p>

                        {isEditing ? (
                            <>
                                <p>
                                    password: 
                                    <input
                                        type="text"
                                        value={editPassword}
                                        onChange={e => setEditPassword(e.target.value)}
                                        style={{ marginLeft: "10px" }}
                                    />
                                </p>
                                <p>
                                    role:
                                    <input
                                        type="text"
                                        value={editRole}
                                        onChange={e => setEditRole(e.target.value)}
                                        style={{ marginLeft: "10px" }}
                                    />
                                </p>
                                <button onClick={handleUpdate} style={{ marginTop: "10px", marginRight: "10px" }}>저장</button>
                                <button onClick={() => setIsEditing(false)} style={{ marginTop: "10px" }}>취소</button>
                            </>
                        ) : (
                            <>
                                <p>password: {detail.password}</p>
                                <p>role: {detail.role}</p>
                                <button onClick={() => setIsEditing(true)} style={{ marginTop: "20px", marginRight: "10px", cursor: "pointer" }}>수정</button>
                                <button onClick={handleDelete} style={{ marginTop: "20px", cursor: "pointer" }}>삭제</button>
                            </>
                        )}
                    </div>
                )}
            </div>
        </>
    );
};

export default MemberDetailCon;




