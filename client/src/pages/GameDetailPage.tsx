import { useParams } from "react-router";

function GameDetailPage() {
  const { id } = useParams();

  return (
    <h1 className="font-display font-extrabold text-3xl">
      GameDetailPage {id}
    </h1>
  );
}

export default GameDetailPage;
