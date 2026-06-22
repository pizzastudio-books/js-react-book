import { useUser } from "../context/UserContext.jsx";

function UserHeader() {
  const { userName, setUserName } = useUser();

  return (
    <div className="demo">
      <p className="welcome">
        환영합니다, <strong>{userName}</strong>님
      </p>

      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="이름을 바꿔 보세요"
      />
    </div>
  );
}

export default UserHeader;
