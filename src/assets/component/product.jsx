import productData from '../../utils/product_data'
import React, { useState } from 'react';
import styles from "../styles/product.module.css";

function Product() {
    const [books, setBooks] = useState(productData);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        nama: "",
        penulis: "",
        tahun: "",
        deskripsi: "",
        harga: "",
        gambar: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // tambah / update buku
    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.id) {
            // update data
            setBooks(
                books.map((book) =>
                    book.id === formData.id ? { ...formData, id: book.id } : book
                )
            );
        } else {
            // tambah baru
            setBooks([...books, { ...formData, id: Date.now() }]);
        }
        setShowModal(false);
        setFormData({
            id: null,
            nama: "",
            penulis: "",
            tahun: "",
            deskripsi: "",
            harga: "",
            gambar: ""
        });
    };

    // hapus buku
    const handleDelete = (id) => {
        setBooks(books.filter((book) => book.id !== id));
    };

    // edit buku
    const handleEdit = (book) => {
        setFormData(book);
        setShowModal(true);
    };

    return (
        <div className="container py-5">
            <h2 className={styles.pageTitle}>
                Book Collection
            </h2>

            <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}>
                <button className={styles.customBtn} onClick={() => setShowModal(true)}>Add a New Book</button>
            </div>

            <div className={styles.row}>
                {books.map((book) => (
                    <div key={book.id} className={styles.col}>
                        <div className={styles.card}>
                            <div className={styles.cardImgContainer}>
                                <img src={book.gambar} alt={book.nama} className={styles.cardImg} />
                            </div>
                            <div className={styles.cardBody}>
                                <h5 className={styles.cardTitle}>{book.nama}</h5>
                                <p className={styles.cardText}>
                                    <strong>Author :</strong> {book.penulis} <br />
                                    <strong>Year :</strong> {book.tahun} <br />
                                    <strong>Price :</strong> Rp {book.harga.toLocaleString()}
                                </p>
                                <p className={styles.cardDesc}>{book.deskripsi}</p>
                                <div className={styles.cardActions}>
                                    <button
                                        className={`btn btn-warning btn-sm`}
                                        onClick={() => handleEdit(book)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className={`btn btn-danger btn-sm`}
                                        onClick={() => handleDelete(book.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <div
                    className="modal show d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog">
                        <div className="modal-content p-3">
                            <h5 style={{ color: "#0f2879", fontWeight: 700, marginBottom: "1rem" }}>
                                {formData.id ? "Edit Buku" : "Tambah Buku Baru"}
                            </h5>
                            <form onSubmit={handleSubmit}>
                                <label style={{ color: "#0f2879", fontWeight: 600 }}>Title</label>
                                <input
                                    type="text"
                                    name="nama"
                                    placeholder="Enter the title"
                                    className="form-control mb-2"
                                    value={formData.nama}
                                    onChange={handleChange}
                                    style={{ borderColor: "#0f2879" }}
                                    required
                                />

                                <label style={{ color: "#0f2879", fontWeight: 600 }}>Author</label>
                                <input
                                    type="text"
                                    name="penulis"
                                    placeholder="Enter the Author"
                                    className="form-control mb-2"
                                    value={formData.penulis}
                                    onChange={handleChange}
                                    style={{ borderColor: "#0f2879" }}
                                    required
                                />

                                <label style={{ color: "#0f2879", fontWeight: 600 }}>Year</label>
                                <input
                                    type="number"
                                    name="tahun"
                                    placeholder="Enter the year"
                                    className="form-control mb-2"
                                    value={formData.tahun}
                                    onChange={handleChange}
                                    style={{ borderColor: "#0f2879" }}
                                    required
                                />

                                <label style={{ color: "#0f2879", fontWeight: 600 }}>Description</label>
                                <textarea
                                    name="deskripsi"
                                    placeholder="Enter the description"
                                    className="form-control mb-2"
                                    value={formData.deskripsi}
                                    onChange={handleChange}
                                    style={{ borderColor: "#0f2879" }}
                                    required
                                />

                                <label style={{ color: "#0f2879", fontWeight: 600 }}>Price</label>
                                <input
                                    type="number"
                                    name="harga"
                                    placeholder="Enter the price"
                                    className="form-control mb-2"
                                    value={formData.harga}
                                    onChange={handleChange}
                                    style={{ borderColor: "#0f2879" }}
                                    required
                                />

                                <label style={{ color: "#0f2879", fontWeight: 600 }}>Link Gambar</label>
                                <input
                                    type="text"
                                    name="gambar"
                                    placeholder="Enter the book's image URL"
                                    className="form-control mb-2"
                                    value={formData.gambar}
                                    onChange={handleChange}
                                    style={{ borderColor: "#0f2879" }}
                                    required
                                />

                                <div className="d-flex justify-content-end gap-2 mt-3">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setShowModal(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-success">
                                        Save
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
export default Product