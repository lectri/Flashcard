import { useContext, useState } from "react";
import { SetsContext } from "../../context/SetsContext";
import Styles from "./Viewer.module.css";
import { ArrowBack } from "@nine-thirty-five/material-symbols-react/outlined";
import { ArrowForward } from "@nine-thirty-five/material-symbols-react/outlined";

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

    const currSetLength = currSet.cards.length;

    if (currSetLength === 0) {
        return (
            <p>There are currently no cards in this set.</p>
        );
    }

    const currCard = currSet.cards[currIndex];

    const handleCardClick = () => {
        setIsFlipped(prev => !prev);
    }

    const handleGoLeft = () => {
        setCurrIndex(prev => Math.max(0, prev - 1));
        setIsFlipped(false);
    }

    const handleGoRight = () => {
        setCurrIndex(prev => Math.min(currSetLength - 1, prev + 1));
        setIsFlipped(false);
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
                    <button type="button" onClick={handleGoLeft} 
                    aria-label="Previous card" aria-hidden="true">
                        <ArrowBack aria-hidden="true"/>
                    </button>   

                    <p>{currIndex + 1} / {currSetLength}</p>
                    
                    <button type="button" onClick={handleGoRight} 
                    aria-label="Next Card" aria-hidden="true">
                        <ArrowForward aria-hidden="true"/>
                    </button>
                </div> 


            </div>
        </div>
        </>
    );
}

export default Viewer;