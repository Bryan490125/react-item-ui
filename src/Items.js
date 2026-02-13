import { useEffect, useState } from "react";

const API = process.env.REACT_APP_API_URL ? `${process.env.REACT_APP_API_URL}/api/items` : "http://localhost:3000/api/items";

function Items() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({
        itemName: "",
        itemCategory: "",
        itemPrice: "",
        status: ""
    });

    const fetchItems = async () => {
        try {
            const res = await fetch(API);
            const data = await res.json();
            setItems(data);
        } catch (error) {
            console.error("Failed to fetch items", error);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const submitItem = async () => {
        await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        setForm({ itemName: "", itemCategory: "", itemPrice: "", status: "" });
        fetchItems();
    };

    const deleteItem = async (id) => {
        await fetch(`${API}/${id}`, { method: "DELETE" });
        fetchItems();
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>Item Manager</h2>

            <div style={{ marginBottom: 20 }}>
                <input placeholder="Name" value={form.itemName}
                    onChange={e => setForm({ ...form, itemName: e.target.value })} style={{ marginRight: 10 }} />

                <input placeholder="Category" value={form.itemCategory}
                    onChange={e => setForm({ ...form, itemCategory: e.target.value })} style={{ marginRight: 10 }} />

                <input placeholder="Price" value={form.itemPrice}
                    onChange={e => setForm({ ...form, itemPrice: e.target.value })} style={{ marginRight: 10 }} />

                <input placeholder="Status" value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value })} style={{ marginRight: 10 }} />

                <button onClick={submitItem}>Add Item</button>
            </div>

            <ul>
                {items.map(item => (
                    <li key={item._id} style={{ marginBottom: 5 }}>
                        {item.itemName} - {item.itemCategory} - {item.itemPrice} - {item.status}
                        <button onClick={() => deleteItem(item._id)} style={{ marginLeft: 10 }}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Items;
