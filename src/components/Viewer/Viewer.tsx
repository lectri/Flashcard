import { useContext } from "react";
import { SetsContext } from "../../context/SetsContext";

type ViewerProps = {
    setId: number | undefined,
}

const Viewer = ({setId}: ViewerProps) => {
    const { setsList } = useContext(SetsContext);

    if (setId === undefined) {
        return (
            <p>Sorry, there was an error loading your flashcard set.</p>
        );
    }

    const currSet = setsList.find(mySet => mySet.id === setId);

    if (!currSet) {
        return (
            <p>Sorry, your flashcard set couldn't be found.</p>
        );
    }
    
    return (
        <>
            <h1>{currSet.title}</h1>
            {currSet.description && <h2>{currSet.description}</h2>}
        </>
    );
}

export default Viewer;