import NewFlashcardSet from "../NewSet/NewSet";
import FlashcardSetPreview from "../SetPreview/SetPreview";
import Footer from "../Footer/Footer";

const Home = ({onCreateSet} : {onCreateSet: () => void}) => {
    return (
        <>
        <NewFlashcardSet onCreateSet={onCreateSet}/>
        <FlashcardSetPreview/>
        <Footer/>
        </>
    )
}

export default Home;