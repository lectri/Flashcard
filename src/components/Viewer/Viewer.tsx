import { useContext, useState } from "react";
import { SetsContext } from "../../context/SetsContext";
import Styles from "./Viewer.module.css";

type ViewerProps = {
    setId: number | undefined,
}

const Viewer = ({setId}: ViewerProps) => {
    const { setsList } = useContext(SetsContext);
    const [isFlipped, setIsFlipped] = useState(false);
    const [currIndex, setCurrIndex] = useState(0);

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

    if (currSet.cards.length === 0) {
        return (
            <p>There are currently no cards in this set.</p>
        );
    }

    const currCard = currSet.cards[currIndex];

    const handleCardClick = () => {
        setIsFlipped(prev => !prev);
    }
    
    return (
        <>
        <div className={Styles["viewer"]}>
            <div className={Styles["set-info"]}>
                <h1>{currSet.title}</h1>
                {currSet.description && <p>{currSet.description}</p>}
            </div>

            <div className={Styles["flashcard-deck"]}>
                    <button type="button" className={Styles["card"]} onClick={handleCardClick} aria-pressed={isFlipped}>
                        <span>{isFlipped ? currCard.definition : currCard.title}</span>
                    </button>

                <div className={Styles["button-row"]}>

                </div>
            </div>
        </div>
        </>
    );
}

export default Viewer;