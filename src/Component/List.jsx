import React, { useState, useEffect } from 'react';
import './List.css';
import axios from 'axios';

// --- Icons ---
const IconEdit = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const IconTrash = () => (
  <svg width="18" height="18" fill="none" stroke="#ef4444" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
  </svg>
);

const IconPlus = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path d="M12 5v14M5 12h14"/>
  </svg>
);

// --- Icons for Pagination ---
const IconChevronLeft = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M15 19l-7-7 7-7" />
  </svg>
);

const IconChevronRight = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M9 5l7 7-7 7" />
  </svg>
);

// --- Component ---
export const List = () => {

  // ✅ STATES
  const [members, setMembers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // ✅ PAGINATION STATES
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5); // Show 5 members per page

  const [formData, setFormData] = useState({
    id: '',
    fname: '',
    lname: '',
    email: '',
  });

  // ✅ FETCH DATA
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3000/students");
      const data = response.data.data || response.data;
      setMembers(data);
      // Reset to page 1 when data refreshes
      setCurrentPage(1);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ PAGINATION LOGIC
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = members.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(members.length / itemsPerPage);

  // --- Pagination Handlers ---
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      try {
        await axios.delete(`http://localhost:3000/students/${id}`);
        fetchData();
      } catch (error) {
        console.error("Error deleting:", error);
      }
    }
  };

  // ✅ EDIT (OPEN MODAL)
  const handleEdit = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3000/students/${id}`
      );

      const student = response.data.data || response.data;

      setFormData({
        id: student.id,
        fname: student.fname,
        lname: student.lname,
        email: student.email
      });

      setIsModalOpen(true);

    } catch (error) {
      console.error(error);
    }
  };

  // ✅ UPDATE
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:3000/students/${formData.id}`,
        formData
      );

      setIsModalOpen(false);
      fetchData();

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="list-container">
      <div className="list-card">

        {/* Header */}
        <div className="list-header">
          <h2>Team Members</h2>
          <button className="btn-add" onClick={() => alert("Add functionality can be added here!")}>
            <IconPlus /> <span>Add Member</span>
          </button>
        </div>

        {/* ✅ EDIT MODAL */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Edit Member</h3>
                <button className="close-modal" onClick={() => setIsModalOpen(false)}>&times;</button>
              </div>
              
              <form onSubmit={handleUpdate}>
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    value={formData.fname || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, fname: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    value={formData.lname || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, lname: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={formData.email || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="modal-actions">
                  <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-save">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Table */}
        <table>
          <thead>
            <tr>
              <th>EMAIL</th>
              <th>FNAME</th>
              <th>LNAME</th>
              <th className="text-right">ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="loading-text">Loading members...</td>
              </tr>
            ) : currentItems.length > 0 ? (
              currentItems.map((m) => (
                <tr key={m.id}>
                  <td>{m.email}</td>
                  <td>{m.fname}</td>
                  <td>{m.lname}</td>

                  <td className="text-right">
                    <button className="btn-action btn-edit" onClick={() => handleEdit(m.id)}>
                      <IconEdit />
                    </button>

                    <button className="btn-action btn-delete" onClick={() => handleDelete(m.id)}>
                      <IconTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="loading-text">No members found.</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* ✅ PAGINATION CONTROLS */}
        {members.length > itemsPerPage && (
          <div className="pagination">
            <button 
              onClick={handlePrevPage} 
              disabled={currentPage === 1}
              className="pagination-btn"
              title="Previous Page"
            >
              <IconChevronLeft />
            </button>

            <div className="page-numbers">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                <button
                  key={number}
                  onClick={() => handlePageClick(number)}
                  className={`pagination-number ${currentPage === number ? 'active' : ''}`}
                >
                  {number}
                </button>
              ))}
            </div>

            <button 
              onClick={handleNextPage} 
              disabled={currentPage === totalPages}
              className="pagination-btn"
              title="Next Page"
            >
              <IconChevronRight />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};