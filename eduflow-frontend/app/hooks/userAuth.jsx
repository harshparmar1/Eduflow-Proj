import { useSelector } from "react-redux";

const useUserAuth = () => {
  const { user } = useSelector((state) => state.auth);
  return !!user; // Returns true if user exists, otherwise false
};

export default useUserAuth;
