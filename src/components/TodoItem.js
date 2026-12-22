import React from 'react'
import './TodoItem.css'

export default function TodoItem({ item, doneItem, deleteItem }) {

    const textStyle = {
        textDecoration: item.done ? "line-through" : "none",
        color: item.done ? "green" : "black"
    };

    return (
        <div className="todo-item">
            <h3
                className="todo-text"
                style={textStyle}
                onDoubleClick={() => {
                    doneItem(item);
                }}
            >
                {item.text}
            </h3>

            <button className="x-btn" onClick={() => {
                deleteItem(item);
            }}>
                X
            </button>
        </div>
    )
}