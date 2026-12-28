import { useState } from "react";
import NavBar from "../NavBar/NavBar";
import Home from "../Home/Home";
import Creator from "../Creator/Creator";
import SetsProvider from "../../context/SetsContext";
import Viewer from "../Viewer/Viewer";

// Decides what parts of the website to show, and hides all others
const PageManager = () => {

    type View = "home" | "creator" | "viewer";
    const [view, setView] = useState<View>("home");

    const [activeSetId, setActiveSetId] = useState<number | undefined>(undefined);

    return (
    <> 
    <SetsProvider>
        <NavBar/>
        
        {/* Home */}
        {view === "home" && <Home onCreateSet={() => setView("creator")}/>}

        {/* Flashcard Creator */}
        {view === "creator" && 
            <Creator 
            key={activeSetId ?? "new"} 
            givenId={activeSetId}
            afterSave={(savedId) => { 
                setActiveSetId(savedId);
                setView("viewer");
            }}
            />
        }

        {/* Flashcard Set Viewer */}
        {view === "viewer" && <Viewer setId={activeSetId}/>}
    </SetsProvider>
    </>
    );
}

export default PageManager;