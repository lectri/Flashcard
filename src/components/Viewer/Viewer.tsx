import { useContext, useState } from "react";
import { SetsContext } from "../../context/SetsContext";
import Styles from "./Viewer.module.css";
import { ArrowBack } from "@nine-thirty-five/material-symbols-react/outlined";
import { ArrowForward } from "@nine-thirty-five/material-symbols-react/outlined";
import { Shuffle } from "@nine-thirty-five/material-symbols-react/outlined";

type ViewerProps = {
    setId: number | undefined,
}

// Fisher-Yates shuffle
const shuffleArray = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

const Viewer = ({setId}: ViewerProps) => {    
    const { setsList } = useContext(SetsContext);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isShuffled, setIsShuffled] = useState(false);
    const [currIndex, setCurrIndex] = useState(0);

    const currSet = setsList.find(mySet => mySet.id === setId)

    const [displayCards, setDisplayCards] = useState(currSet ? [...currSet.cards] : []);

    if (setId === undefined) {
        return (
            <p>Sorry, there was an error loading your flashcard set.</p>
        );
    }    

    if (!currSet) {
        return (
            <p>Sorry, your flashcard set couldn't be found.</p>
        );
    }

    const currSetLength = displayCards.length;

    if (currSetLength === 0) {
        return (
            <p>There are currently no cards in this set.</p>
        );
    }

    const currCard = displayCards[currIndex];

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

    const handleShuffle = () => {
        if (!currSet) return;

        if (!isShuffled) {
            setDisplayCards(shuffleArray(currSet.cards));
            setIsShuffled(true);
        }

        else {
            setDisplayCards([...currSet.cards]);
            setIsShuffled(false);
        }


        setCurrIndex(0);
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
                    <div className={Styles["row-spacer"]} aria-hidden="true"/>
                    <div className={Styles["card-nav"]}>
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

                    <div className={Styles["deck-actions"]}>
                        <button className={Styles["shuffle"]} type="button" onClick={handleShuffle}
                        aria-label={isShuffled ? "Unshuffle cards" : "Shuffle cards"}
                        aria-hidden="true"
                        aria-pressed={isShuffled}
                        >
                            <Shuffle aria-hidden="true"/>
                        </button>
                    </div>

                </div> 


            </div>
        </div>
        </>
    );
}

export default Viewer;

// On mobile: Give anything that's not flashcard navigation its own line

// On Desktop:
// Give the shuffle button its own class (?)
// Make the shuffle button align to the right of the button-row