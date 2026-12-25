import Button from "../Button/Button";
import Styles from "./Creator.module.css";
import ButtonStyles from "../Button/creator.module.css";
import CardWidget from "../CardWidget/CardWidget";
import { SetsContext, type CardData } from "../../context/SetsContext";
import { useEffect, useRef, useState } from "react";
import { useContext } from "react";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { closestCorners, DndContext, KeyboardSensor, PointerSensor, 
    TouchSensor, useSensor, useSensors, type DragEndEvent, type UniqueIdentifier } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";

type CreatorProps = {
    givenId?: number,
    afterSave: (setId: number) => void
}

const Creator = ({ givenId, afterSave } : CreatorProps) => {
    const nextCardIdRef = useRef(3);
    const [cardData, setCardData] = useState<CardData[]>([
        {id: 1, title: '', definition: '', index: 1},
        {id: 2, title: '', definition: '', index: 2},
    ]);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const { setsList, setSetsList, nextId, setNextId } = useContext(SetsContext);
    const [currentSetId, setCurrentSetId] = useState<number | null>(givenId ?? null);

    const hydratedIdRef = useRef<number | null>(null);

    useEffect(() => {
        if (givenId === undefined) {
            if (hydratedIdRef.current !== null) {
                setTitle('');
                setDescription('');
                setCardData([
                    {id: 1, title: '', definition: '', index: 1},
                    {id: 2, title: '', definition: '', index: 2},
                ]);

                nextCardIdRef.current = 3;
                setCurrentSetId(null);
                hydratedIdRef.current = null;
            }
            return;
        }

        // Set has been hydrated already
        if (hydratedIdRef.current === givenId) return;

        const existingSet = setsList.find(set => set.id === givenId);
        if (!existingSet) {
            console.error('ERROR: Set not found! ID: ' + givenId);
            window.alert('There was an error loading this flashcard set.');
            return;
        }

        setTitle(existingSet.title);
        setDescription(existingSet.description);
        setCardData(existingSet.cards);
        setCurrentSetId(existingSet.id);

        const maxCardId = existingSet.cards.reduce(
            (max, card) => Math.max(max, card.id), 0);

        nextCardIdRef.current = Math.max(nextCardIdRef.current, maxCardId + 1);
        hydratedIdRef.current = givenId;

    }, [givenId, setsList]);

    console.log(setsList);
    console.log(nextId);
    
    const createCardWidget = () =>  {
        const nextId = nextCardIdRef.current;
        nextCardIdRef.current += 1;

        setCardData(prevCards => [
            ...prevCards,
            {
                id: nextId,
                title: '',
                definition: '',
                index: prevCards.length + 1,
            }
        ]);
    }
    
    const deleteCardWidget = (card_id: number) => {
        if (cardData.length !== 1) {
            setCardData(prevCardData => prevCardData.filter(data => data.id !== card_id).map((card, i) => ({...card, index: i + 1})));
        }

        else {
            window.alert('You need at least one card in your set.');
        }
    }
    
    const handleDragEnd = (event: DragEndEvent) => {
        const {active, over} = event;
        
        // The card didn't move anywhere, so do nothing
        if (over == null || active.id == over.id) return;
        
        setCardData(cards => {
            const originalPos = cards.findIndex(card => card.id === active.id);
            const newPos = cards.findIndex(card => card.id === over.id);

            if (originalPos == -1 || newPos == -1) return cards;

            const swappedCards = arrayMove(cards, originalPos, newPos);

            return swappedCards.map((card, i) => ({ ...card, index: i + 1 }));
        })
    }

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(TouchSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const onSave = () => {
        if (!title.trim()) {
            window.alert('Please add a title.');
            return;
        }

        let isEmpty = true;

        for (const card of cardData) {
            if (card.title.trim() && card.definition.trim()) {
                isEmpty = false;
                break;
            }
        }

        if (isEmpty) {
            window.alert('You must have at least one flashcard with a title and definition.');
            return;
        }

        const validCards = cardData.filter(item => item.title.trim() && item.definition.trim())
            .map((item, i) => ({...item, index: i + 1}));

        const newSet = {
            id: -1, // Placeholder id
            title: title,
            description: description,
            cards: validCards,
        }

        // Create entry in sets list
        if (currentSetId == null) {        
            const maxId = setsList.reduce((max, set) => Math.max(max, set.id), 0);
            const savedId = Math.max(nextId, maxId + 1);
            newSet.id = savedId;

            setNextId(savedId + 1);
            setCurrentSetId(savedId);
            setSetsList(prev => [...prev, newSet]);

            afterSave(savedId);
        }

        // Update entry in sets list
        else {
            newSet.id = currentSetId;

            setSetsList(prev => prev.map(item => item.id === newSet.id ? newSet : item));
            afterSave(newSet.id);
        }

        window.alert('Saved successfully.');
    }

    const updateCardField = (cardId: number, field: 'title' | 'definition', value: string) => {
        // Find matching card ID and update its value
        setCardData(prev => prev.map(card => card.id === cardId ? {...card, [field]: value}: card));
    }

    return (
        <>
        <div className={Styles['creator']}>
            <div className={Styles['title-desc-container']}>
                <p>Title</p>
                <input id="creator-title" type="text" className={Styles['title-desc']}
                placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)}></input>
                <p>Description</p>
                <input id="creator-description" type="text" className={Styles['title-desc']}
                placeholder="Description" value={description} onChange={(e) => {setDescription(e.target.value)}}></input>
            </div>

            <div className={ButtonStyles['button-row']}>
                    <Button label="Save" onClick={onSave}/>
            </div>
            
            <div className={Styles['cards']}>
            <DndContext
            sensors={sensors} 
            onDragEnd={handleDragEnd}
            collisionDetection={closestCorners}
            modifiers={[restrictToVerticalAxis]}>
                <SortableContext items={cardData.map(card => card.id)} strategy={verticalListSortingStrategy}>
                {cardData.map(card => (
                    <CardWidget key={card.id} card={card} onUpdate={updateCardField} onDelete={deleteCardWidget}/>
            ))}
            </SortableContext>
            </DndContext>
            </div>

            <div className={ButtonStyles['button-row']}>
                <Button label="Add card" onClick={createCardWidget}/>
                <Button label="Save" onClick={onSave}/>
            </div>
        </div>
        </>
    );
}

export default Creator;