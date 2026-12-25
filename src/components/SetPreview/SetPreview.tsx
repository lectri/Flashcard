import Styles from './setpreview.module.css';

const SetPreview = () => {
    return (
        <>
        <div className={Styles['set-preview']}>
            <h2>Your flashcard sets</h2>
            <p>No flashcards found. Create a new set!</p>
        </div>

        </>
    );
}

export default SetPreview;