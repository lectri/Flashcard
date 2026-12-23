import Styles from './CardWidget.module.css';
import Button from '../Button/Button';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { DragHandle } from '@nine-thirty-five/material-symbols-react/outlined';
import { Delete } from '@nine-thirty-five/material-symbols-react/outlined';
import type { CardData } from '../../context/SetsContext';

type CardWidgetProps = {
    card: CardData, 
    onUpdate: (id: number, field: "title" | "definition", value: string) => void,
    onDelete: (id: number) => void,

}

const CardWidget = ({card, onUpdate, onDelete} : CardWidgetProps) => {
    const {attributes, listeners, setNodeRef, transform, transition} = useSortable({ id: card.id });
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
                    <p>{card.index}</p>
                    <span className={Styles['delete-button']}>
                        <Button onClick={() => onDelete(card.id)}>
                            <Delete size={32} color='white'/>
                        </Button>
                        

                    </span>
                </div>

                <p>Term:</p>
                <textarea 
                id={"title-" + card.id}
                value={card.title}
                onChange={(e) => onUpdate(card.id, 'title', e.target.value)}
                ></textarea>
                <p>Definition:</p>
                <textarea 
                id={"definition-" + card.id}
                value={card.definition}
                onChange={(e) => onUpdate(card.id, 'definition', e.target.value)}
                ></textarea>
        </div>
        
    )
}

export default CardWidget;