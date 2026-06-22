import { useUser } from "../context/UserContext.jsx";

function UserGreeting() {
  const { userName } = useUser();

  return (
    <div className="demo">
      <p className="greeting">{userName}님, 오늘도 반갑습니다.</p>
    </div>
  );
}

export default UserGreeting;
