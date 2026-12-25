import { useState } from "react";
import NavBar from "../NavBar/NavBar";
import Home from "../Home/Home";
import Creator from "../Creator/Creator";
import SetsProvider from "../../context/SetsContext";

// Decides what parts of the website to show, and hides all others
const PageManager = () => {

    type View = "home" | "creator";
    const [view, setView] = useState<View>("home");

    return (
    <> 
    <SetsProvider>
        <NavBar/>
        
        {/* Home */}
        {view === "home" && <Home onCreateSet={() => setView("creator")}/>}

        {/* Flashcard Creator */}
        {view === "creator" && 
            <Creator/>
        }
    </SetsProvider>
    </>
    );
}

export default PageManager;