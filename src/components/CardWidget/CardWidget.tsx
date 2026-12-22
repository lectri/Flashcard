import Styles from './CardWidget.module.css';
import Button from '../Button/Button';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { DragHandle } from '@nine-thirty-five/material-symbols-react/outlined';
import { Delete } from '@nine-thirty-five/material-symbols-react/outlined';

const CardWidget = ({cardId, index, onDelete} : {cardId: number, index: number, onDelete: (id: number) => void }) => {
    const {attributes, listeners, setNodeRef, transform, transition} = useSortable({ id: cardId });
    const style = {
        transition,
        transform: CSS.Transform.toString(transform)
    };
    return (
        
        <div ref={setNodeRef}  style={style} className={Styles['card-widget']}>
                <div className={Styles['top-row']}>
                    <div {...attributes} {...listeners} className={Styles['drag-handle']}>
                        <DragHandle size={32}/>
                    </div>
                    <p>{index}</p>
                    <span className={Styles['delete-button']}>
                        <Button onClick={() => onDelete(cardId)}>
                            <Delete size={32} color='white'/>
                        </Button>
                        

                    </span>
                </div>

                <p>Term:</p>
                <textarea id={"title-"+cardId}></textarea>
                <p>Definition:</p>
                <textarea id={"definition-"+cardId}></textarea>
        </div>
        
    )
}

export default CardWidget;