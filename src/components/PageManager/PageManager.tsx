import { useState } from "react";
import NavBar from "../NavBar/NavBar";
import Home from "../Home/Home";
import FlashcardCreator from "../FlashcardCreator/FlashcardCreator";
import SetsProvider from "../../context/SetsContext";

// Decides what parts of the website to show, and hides all others
const PageManager = () => {

    type View = "home" | "flashcard-creator";
    const [view, setView] = useState<View>("home");

    return (
    <> 
        <NavBar/>
        
        {/* Home */}
        {view === "home" && <Home onCreateSet={() => setView("flashcard-creator")}/>}

        {/* Flashcard Creator */}
        {view === "flashcard-creator" && 
        <SetsProvider>
            <FlashcardCreator/>
        </SetsProvider>
        }
    </>
    );
}

export default PageManager;