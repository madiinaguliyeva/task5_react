import React, { useRef, useState } from 'react'
import TodoItem from './TodoItem';
import './TodoMenu.css'

export default function TodoMenu() {

    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");

    const [deleteId, setDeleteId] = useState(0);
    const [deleteText, setDeleteText] = useState("");

    const next = useRef(1);
    const input = useRef(null);

    const handleTextChange = (e) => {
        setText(e.target.value);
    }

    const addTodo = () => {
        if (text.trim() !== "") {

            setTodos([
                ...todos,
                {
                    id: next.current,
                    text: text,
                    done: false
                }
            ]);

            setText("");

            next.current += 1;
            input.current.focus();
        }
    }

    const handleDone = (todo) => {
        const filteredTodos = todos.filter(t => t.id !== todo.id);

        setTodos([
            ...filteredTodos,
            {
                id: todo.id,
                text: todo.text,
                done: !todo.done
            }
        ]);
    }

    const askDelete = (todo) => {
        setDeleteId(todo.id);
        setDeleteText(todo.text);
    }

    const handleYes = () => {
        const filteredTodos = todos.filter(t => t.id !== deleteId);
        setTodos(filteredTodos);

        setDeleteId(0);
        setDeleteText("");
    }

    const handleNo = () => {
        setDeleteId(0);
        setDeleteText("");
    }

    const blurStyle = {
        filter: deleteId !== 0 ? "blur(5px)" : "none"
    };

    return (
        <div>

            <div className="todo-container" style={blurStyle}>
                <h1 className="todo-title">Todo List</h1>

                <section>
                    <input
                        ref={input}
                        className="todo-input"
                        placeholder="Enter todo"
                        value={text}
                        onChange={handleTextChange}
                    />
                    <button className="add-btn" onClick={addTodo}>ADD</button>
                </section>

                <div className="todo-list">
                    {
                        todos.map((t) => (
                            <TodoItem
                                key={t.id}
                                item={t}
                                doneItem={handleDone}
                                deleteItem={askDelete}
                            />
                        ))
                    }
                </div>
            </div>

            {deleteId !== 0 && (
                <div className="dialog">
                    <h3>Are you sure to delete "{deleteText}" ?</h3>

                    <button className="yes-btn" onClick={handleYes}>YES</button>
                    <button className="no-btn" onClick={handleNo}>NO</button>
                </div>
            )}

        </div>
    )
}