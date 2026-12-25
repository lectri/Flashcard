import NewSet from "../NewSet/NewSet";
import SetPreview from "../SetPreview/SetPreview";
import Footer from "../Footer/Footer";

const Home = ({onCreateSet} : {onCreateSet: () => void}) => {
    return (
        <>
        <NewSet onCreateSet={onCreateSet}/>
        <SetPreview/>
        <Footer/>
        </>
    )
}

export default Home;