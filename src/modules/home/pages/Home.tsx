import { useLocation } from "react-router-dom";

export const Home = () => {
  const localtion = useLocation();
  console.log(localtion);
  return (
    <div>Home</div>
  )
}