import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { memberListThunk } from "../service/authThunk";
import HeaderCom from "../components/common/HeaderCom";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Wrap = styled.div`
    width: 600px;
    margin: 150px auto;
`;

const IntroBox = styled.div`
    text-align: center;
    margin-bottom: 20px;
`;

const Title = styled.h2`
    margin-bottom: 10px;
`;

const Guide = styled.div`
    display: flex;
    justify-content: space-around;
    font-weight: bold;
    padding: 10px 0;
    border-top: 1px solid #ccc;
    border-bottom: 2px solid #333;
`;

const Row = styled.div`
    display: flex;
    justify-content: space-around;
    padding: 10px 0;
    border-bottom: 1px solid #ccc;
`;

const MemberListCon = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { list, loading, error } = useSelector(state => state.member);
    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);

    useEffect(() => {
        dispatch(memberListThunk());
    }, [dispatch]);

    const handleClick = (username) => {
        if (!isLoggedIn) {
            navigate("/login");
        } else {
            navigate(`/member/${username}`);
        }
    };

    return (
        <>
            <HeaderCom />
            <Wrap>
                <IntroBox>
                    <Title>회원목록</Title>
                </IntroBox>

                <Guide>
                    <div>아이디</div>
                    <div>비밀번호</div>
                    <div>ROLE</div>
                </Guide>

                {loading && <p style={{ textAlign: "center" }}>로딩중...</p>}
                {error && <p style={{ color: "red" }}>{error}</p>}

                {list.map((member, index) => (
                    <Row key={index}>
                        <div
                            style={{ color: "blue", cursor: "pointer" }}
                            onClick={() => handleClick(member.username)}
                        >
                            {member.username}
                        </div>
                        <div>111</div>
                        <div>{member.role}</div>
                    </Row>
                ))}
            </Wrap>
        </>
    );
};

export default MemberListCon;




