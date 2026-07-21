import React, { useState, useEffect } from 'react';
import { 
  DEFAULT_BOOKS, 
  DEFAULT_CATEGORIES, 
  DEFAULT_USERS, 
  DEFAULT_BORROW_RECORDS, 
  DEFAULT_NOTIFICATIONS, 
  DEFAULT_SETTINGS,
  getStoredData,
  setStoredData,
  resetAllData
} from './data/mockData';

// Layout & Core Components
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import GlobalSearchModal from './components/GlobalSearchModal';
import Modal from './components/Modal';
import ToastContainer from './components/ToastContainer';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import BooksPage from './pages/BooksPage';
import CategoriesPage from './pages/CategoriesPage';
import BorrowRecordsPage from './pages/BorrowRecordsPage';
import UsersPage from './pages/UsersPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  // Navigation & Layout State
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);

  // Authentication State
  const [currentUser, setCurrentUser] = useState(() => getStoredData('current_user', DEFAULT_USERS[0]));

  // Persistent Data State
  const [books, setBooks] = useState(() => getStoredData('books', DEFAULT_BOOKS));
  const [categories, setCategories] = useState(() => getStoredData('categories', DEFAULT_CATEGORIES));
  const [users, setUsers] = useState(() => getStoredData('users', DEFAULT_USERS));
  const [records, setRecords] = useState(() => getStoredData('records', DEFAULT_BORROW_RECORDS));
  const [notifications, setNotifications] = useState(() => getStoredData('notifications', DEFAULT_NOTIFICATIONS));
  const [settings, setSettings] = useState(() => getStoredData('settings', DEFAULT_SETTINGS));
  const [theme, setTheme] = useState(() => settings?.theme || 'light');

  // Toasts Feedback State
  const [toasts, setToasts] = useState([]);

  // Modal Dialog States
  const [activeModal, setActiveModal] = useState(null); // 'addBook'|'editBook'|'issueBook'|'addCategory'|'editCategory'|'addUser'|'editUser'|'receipt'|'userHistory'
  const [selectedItem, setSelectedItem] = useState(null);

  // Form Field States for Modals
  const [bookForm, setBookForm] = useState({ title: '', author: '', isbn: '', category: 'Computer Science', totalCopies: 5, location: 'Floor 2, Shelf A', cover: '', description: '' });
  const [categoryForm, setCategoryForm] = useState({ name: '', code: '', description: '' });
  const [userForm, setUserForm] = useState({ name: '', studentId: '', email: '', role: 'Student', department: 'Computer Science', phone: '' });
  const [issueForm, setIssueForm] = useState({ userId: '', bookId: '', dueDate: '' });

  // Sync state changes to localStorage
  useEffect(() => { setStoredData('books', books); }, [books]);
  useEffect(() => { setStoredData('categories', categories); }, [categories]);
  useEffect(() => { setStoredData('users', users); }, [users]);
  useEffect(() => { setStoredData('records', records); }, [records]);
  useEffect(() => { setStoredData('notifications', notifications); }, [notifications]);
  useEffect(() => { setStoredData('settings', settings); }, [settings]);
  useEffect(() => { setStoredData('current_user', currentUser); }, [currentUser]);

  // Apply Theme Attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Toast Handler
  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Auth Handlers
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setActivePage('dashboard');
    showToast(`Welcome back, ${user.name}!`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setStoredData('current_user', null);
    setActivePage('login');
    showToast('Signed out of library portal.', 'info');
  };

  // Quick Action Launcher from Dashboard
  const handleQuickAction = (actionType, payload) => {
    if (actionType === 'issue') {
      setIssueForm({
        userId: users.find(u => u.role === 'Student')?.id || '',
        bookId: books.find(b => b.availableCopies > 0)?.id || '',
        dueDate: new Date(Date.now() + (settings.maxBorrowDays || 14) * 86400000).toISOString().slice(0, 10)
      });
      setActiveModal('issueBook');
    } else if (actionType === 'addBook') {
      setBookForm({ title: '', author: '', isbn: '', category: categories[0]?.name || 'Computer Science', totalCopies: 5, location: 'Floor 2, Shelf A-01', cover: '', description: '' });
      setActiveModal('addBook');
    } else if (actionType === 'addUser') {
      setUserForm({ name: '', studentId: `STU-2026-${Math.floor(1000 + Math.random() * 9000)}`, email: '', role: 'Student', department: 'Computer Science', phone: '+1 (555) 019-8877' });
      setActiveModal('addUser');
    } else if (actionType === 'returnBook' || actionType === 'returnRecord') {
      const recToReturn = payload || records.find(r => r.status !== 'Returned');
      if (recToReturn) {
        handleReturnRecord(recToReturn);
      } else {
        showToast('No active borrow records to return.', 'warning');
      }
    }
  };

  // Issue Book Submit Handler
  const handleIssueSubmit = (e) => {
    e.preventDefault();
    const targetBook = books.find(b => b.id === issueForm.bookId);
    const targetUser = users.find(u => u.id === issueForm.userId);

    if (!targetBook || targetBook.availableCopies <= 0) {
      showToast('Selected book is not available for circulation!', 'danger');
      return;
    }

    if (!targetUser) {
      showToast('Please select a valid member!', 'danger');
      return;
    }

    // Create record
    const newRecord = {
      id: `REC-${Math.floor(8000 + Math.random() * 1000)}`,
      bookId: targetBook.id,
      bookTitle: targetBook.title,
      bookIsbn: targetBook.isbn,
      userId: targetUser.id,
      userName: targetUser.name,
      userEmail: targetUser.email,
      issueDate: new Date().toISOString().slice(0, 10),
      dueDate: issueForm.dueDate,
      returnDate: null,
      status: 'Issued',
      fineAmount: 0.00,
      issuedBy: currentUser?.name || 'Admin'
    };

    // Update book copies
    setBooks(books.map(b => b.id === targetBook.id ? { ...b, availableCopies: b.availableCopies - 1 } : b));
    // Update user borrow count
    setUsers(users.map(u => u.id === targetUser.id ? { ...u, borrowedCount: (u.borrowedCount || 0) + 1 } : u));
    // Add record
    setRecords([newRecord, ...records]);

    setActiveModal(null);
    showToast(`Successfully issued '${targetBook.title}' to ${targetUser.name}!`, 'success');
  };

  // Book Return Handler
  const handleReturnRecord = (record) => {
    setRecords(records.map(r => r.id === record.id ? { ...r, status: 'Returned', returnDate: new Date().toISOString().slice(0, 10) } : r));
    setBooks(books.map(b => b.id === record.bookId ? { ...b, availableCopies: Math.min(b.totalCopies, b.availableCopies + 1) } : b));
    setUsers(users.map(u => u.id === record.userId ? { ...u, borrowedCount: Math.max(0, (u.borrowedCount || 1) - 1) } : u));
    showToast(`Book return processed for record #${record.id}`, 'success');
  };

  // Renew Due Date
  const handleRenewRecord = (record) => {
    const currentDue = new Date(record.dueDate);
    currentDue.setDate(currentDue.getDate() + 7);
    const newDueDate = currentDue.toISOString().slice(0, 10);

    setRecords(records.map(r => r.id === record.id ? { ...r, dueDate: newDueDate, status: 'Issued' } : r));
    showToast(`Extended due date for #${record.id} to ${newDueDate}`, 'info');
  };

  // Add Book Submit
  const handleAddBookSubmit = (e) => {
    e.preventDefault();
    const newBook = {
      id: `B-${Math.floor(1000 + Math.random() * 9000)}`,
      ...bookForm,
      totalCopies: parseInt(bookForm.totalCopies) || 1,
      availableCopies: parseInt(bookForm.totalCopies) || 1,
      rating: 4.8,
      cover: bookForm.cover || "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80"
    };

    setBooks([newBook, ...books]);
    setActiveModal(null);
    showToast(`Added '${newBook.title}' to catalog!`, 'success');
  };

  // Add Category Submit
  const handleAddCategorySubmit = (e) => {
    e.preventDefault();
    const newCat = {
      id: `CAT-${categories.length + 1}`,
      name: categoryForm.name,
      code: categoryForm.code || categoryForm.name.slice(0, 3).toUpperCase(),
      description: categoryForm.description,
      color: '#1976D2'
    };
    setCategories([...categories, newCat]);
    setActiveModal(null);
    showToast(`Category '${newCat.name}' created!`, 'success');
  };

  // Add User Submit
  const handleAddUserSubmit = (e) => {
    e.preventDefault();
    const newUser = {
      id: `U-${Math.floor(200 + Math.random() * 800)}`,
      ...userForm,
      status: 'Active',
      borrowedCount: 0,
      maxLimit: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    };
    setUsers([...users, newUser]);
    setActiveModal(null);
    showToast(`Registered member ${newUser.name}!`, 'success');
  };

  // Reset Demo Data
  const handleResetDemoData = () => {
    if (window.confirm("Are you sure you want to reset all library catalog data to factory defaults?")) {
      resetAllData();
      setBooks(DEFAULT_BOOKS);
      setCategories(DEFAULT_CATEGORIES);
      setUsers(DEFAULT_USERS);
      setRecords(DEFAULT_BORROW_RECORDS);
      setNotifications(DEFAULT_NOTIFICATIONS);
      setSettings(DEFAULT_SETTINGS);
      showToast('Restored demo database to defaults.', 'info');
    }
  };

  // If user is not logged in and active page is login
  if (!currentUser || activePage === 'login') {
    return (
      <LoginPage 
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  const overdueCount = records.filter(r => r.status === 'Overdue').length;

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar 
        activePage={activePage}
        setActivePage={setActivePage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        overdueCount={overdueCount}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="main-wrapper">
        <TopNavbar 
          user={currentUser}
          notifications={notifications}
          setNotifications={setNotifications}
          setSidebarOpen={setSidebarOpen}
          onOpenSearch={() => setGlobalSearchOpen(true)}
          setActivePage={setActivePage}
          onLogout={handleLogout}
        />

        <main className="page-content">
          {activePage === 'dashboard' && (
            <DashboardPage 
              books={books}
              users={users}
              records={records}
              onQuickAction={handleQuickAction}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'books' && (
            <BooksPage 
              books={books}
              categories={categories}
              onAddBook={() => {
                setBookForm({ title: '', author: '', isbn: '', category: categories[0]?.name || 'Computer Science', totalCopies: 5, location: 'Floor 2, Shelf A-01', cover: '', description: '' });
                setActiveModal('addBook');
              }}
              onEditBook={(book) => {
                setBookForm(book);
                setSelectedItem(book);
                setActiveModal('editBook');
              }}
              onDeleteBook={(bookId) => {
                setBooks(books.filter(b => b.id !== bookId));
                showToast('Book removed from catalog.', 'warning');
              }}
              onIssueBook={(book) => {
                setIssueForm({
                  userId: users.find(u => u.role === 'Student')?.id || '',
                  bookId: book.id,
                  dueDate: new Date(Date.now() + (settings.maxBorrowDays || 14) * 86400000).toISOString().slice(0, 10)
                });
                setActiveModal('issueBook');
              }}
            />
          )}

          {activePage === 'categories' && (
            <CategoriesPage 
              categories={categories}
              books={books}
              onAddCategory={() => {
                setCategoryForm({ name: '', code: '', description: '' });
                setActiveModal('addCategory');
              }}
              onEditCategory={(cat) => {
                setCategoryForm(cat);
                setSelectedItem(cat);
                setActiveModal('editCategory');
              }}
              onDeleteCategory={(catId) => {
                setCategories(categories.filter(c => c.id !== catId));
                showToast('Category removed.', 'warning');
              }}
              onSelectCategory={(catName) => {
                setActivePage('books');
              }}
            />
          )}

          {activePage === 'borrow' && (
            <BorrowRecordsPage 
              records={records}
              onIssueNew={() => handleQuickAction('issue')}
              onReturnRecord={handleReturnRecord}
              onRenewRecord={handleRenewRecord}
              onPrintReceipt={(rec) => {
                setSelectedItem(rec);
                setActiveModal('receipt');
              }}
            />
          )}

          {activePage === 'users' && (
            <UsersPage 
              users={users}
              onAddUser={() => {
                setUserForm({ name: '', studentId: `STU-2026-${Math.floor(1000 + Math.random() * 9000)}`, email: '', role: 'Student', department: 'Computer Science', phone: '+1 (555) 019-8877' });
                setActiveModal('addUser');
              }}
              onEditUser={(user) => {
                setUserForm(user);
                setSelectedItem(user);
                setActiveModal('editUser');
              }}
              onDeleteUser={(userId) => {
                setUsers(users.filter(u => u.id !== userId));
                showToast('User account removed.', 'warning');
              }}
              onViewHistory={(user) => {
                setSelectedItem(user);
                setActiveModal('userHistory');
              }}
            />
          )}

          {activePage === 'profile' && (
            <ProfilePage 
              user={currentUser}
              onUpdateUser={setCurrentUser}
              onShowToast={showToast}
            />
          )}

          {activePage === 'settings' && (
            <SettingsPage 
              settings={settings}
              onSaveSettings={setSettings}
              onResetData={handleResetDemoData}
              theme={theme}
              setTheme={setTheme}
              onShowToast={showToast}
            />
          )}

          {activePage === '404' && (
            <NotFoundPage onNavigate={setActivePage} />
          )}

          {/* Catch-all for undefined routes */}
          {!['dashboard', 'books', 'categories', 'borrow', 'users', 'profile', 'settings', '404'].includes(activePage) && (
            <NotFoundPage onNavigate={setActivePage} />
          )}
        </main>
      </div>

      {/* Global Search Cmd+K Modal */}
      <GlobalSearchModal 
        isOpen={globalSearchOpen}
        onClose={() => setGlobalSearchOpen(false)}
        books={books}
        users={users}
        records={records}
        onSelectResult={(page) => {
          setActivePage(page);
          setGlobalSearchOpen(false);
        }}
      />

      {/* Toast Snackbar Overlay */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />

      {/* Modal Dialogs */}
      {/* 1. Issue Book Modal */}
      <Modal 
        isOpen={activeModal === 'issueBook'} 
        onClose={() => setActiveModal(null)}
        title="Issue Book to Student"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleIssueSubmit}>Issue Book</button>
          </>
        }
      >
        <form onSubmit={handleIssueSubmit} className="flex flex-col gap-4">
          <div className="input-group">
            <label className="input-label">Select Book</label>
            <select 
              className="input-field"
              value={issueForm.bookId}
              onChange={e => setIssueForm({ ...issueForm, bookId: e.target.value })}
            >
              {books.filter(b => b.availableCopies > 0).map(b => (
                <option key={b.id} value={b.id}>{b.title} ({b.availableCopies} available)</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Select Student / Member</label>
            <select 
              className="input-field"
              value={issueForm.userId}
              onChange={e => setIssueForm({ ...issueForm, userId: e.target.value })}
            >
              {users.map(u => (
                <option key={u.id} value={u.id}>{u.name} ({u.role} - {u.department})</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Due Return Date</label>
            <input 
              type="date"
              className="input-field"
              value={issueForm.dueDate}
              onChange={e => setIssueForm({ ...issueForm, dueDate: e.target.value })}
            />
          </div>
        </form>
      </Modal>

      {/* 2. Add Book Modal */}
      <Modal
        isOpen={activeModal === 'addBook'}
        onClose={() => setActiveModal(null)}
        title="Catalog New Book Title"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleAddBookSubmit}>Save Book</button>
          </>
        }
      >
        <form onSubmit={handleAddBookSubmit} className="flex flex-col gap-3">
          <div className="input-group">
            <label className="input-label">Book Title</label>
            <input 
              type="text" required className="input-field" 
              value={bookForm.title} onChange={e => setBookForm({ ...bookForm, title: e.target.value })}
            />
          </div>
          <div className="grid-2">
            <div className="input-group">
              <label className="input-label">Author(s)</label>
              <input 
                type="text" required className="input-field" 
                value={bookForm.author} onChange={e => setBookForm({ ...bookForm, author: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label className="input-label">ISBN Code</label>
              <input 
                type="text" required className="input-field" 
                value={bookForm.isbn} onChange={e => setBookForm({ ...bookForm, isbn: e.target.value })}
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="input-group">
              <label className="input-label">Academic Category</label>
              <select 
                className="input-field"
                value={bookForm.category} onChange={e => setBookForm({ ...bookForm, category: e.target.value })}
              >
                {categories.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Total Inventory Copies</label>
              <input 
                type="number" min="1" className="input-field" 
                value={bookForm.totalCopies} onChange={e => setBookForm({ ...bookForm, totalCopies: e.target.value })}
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Shelf Location Tag</label>
            <input 
              type="text" className="input-field" placeholder="Floor 2, Shelf B-12"
              value={bookForm.location} onChange={e => setBookForm({ ...bookForm, location: e.target.value })}
            />
          </div>
        </form>
      </Modal>

      {/* 3. Add Category Modal */}
      <Modal
        isOpen={activeModal === 'addCategory'}
        onClose={() => setActiveModal(null)}
        title="Add New Category"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleAddCategorySubmit}>Create Category</button>
          </>
        }
      >
        <form onSubmit={handleAddCategorySubmit} className="flex flex-col gap-3">
          <div className="input-group">
            <label className="input-label">Category Name</label>
            <input 
              type="text" required className="input-field" placeholder="e.g., Artificial Intelligence"
              value={categoryForm.name} onChange={e => setCategoryForm({ ...categoryForm, name: e.target.value })}
            />
          </div>
          <div className="input-group">
            <label className="input-label">Short Code</label>
            <input 
              type="text" required className="input-field" placeholder="AI"
              value={categoryForm.code} onChange={e => setCategoryForm({ ...categoryForm, code: e.target.value })}
            />
          </div>
        </form>
      </Modal>

      {/* 4. Add User Modal */}
      <Modal
        isOpen={activeModal === 'addUser'}
        onClose={() => setActiveModal(null)}
        title="Register New University Member"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleAddUserSubmit}>Register User</button>
          </>
        }
      >
        <form onSubmit={handleAddUserSubmit} className="flex flex-col gap-3">
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input 
              type="text" required className="input-field"
              value={userForm.name} onChange={e => setUserForm({ ...userForm, name: e.target.value })}
            />
          </div>
          <div className="grid-2">
            <div className="input-group">
              <label className="input-label">Email</label>
              <input 
                type="email" required className="input-field"
                value={userForm.email} onChange={e => setUserForm({ ...userForm, email: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Role</label>
              <select 
                className="input-field"
                value={userForm.role} onChange={e => setUserForm({ ...userForm, role: e.target.value })}
              >
                <option value="Student">Student</option>
                <option value="Faculty">Faculty</option>
                <option value="Librarian">Librarian</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          </div>

          <div className="grid-2">
            <div className="input-group">
              <label className="input-label">Department</label>
              <input 
                type="text" className="input-field"
                value={userForm.department} onChange={e => setUserForm({ ...userForm, department: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Phone</label>
              <input 
                type="text" className="input-field"
                value={userForm.phone} onChange={e => setUserForm({ ...userForm, phone: e.target.value })}
              />
            </div>
          </div>
        </form>
      </Modal>

      {/* 5. Printable Receipt Modal */}
      <Modal
        isOpen={activeModal === 'receipt'}
        onClose={() => setActiveModal(null)}
        title="Circulation Issue Receipt"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => window.print()}>Print Receipt</button>
            <button className="btn btn-primary" onClick={() => setActiveModal(null)}>Close</button>
          </>
        }
      >
        {selectedItem && (
          <div className="receipt-slip font-mono">
            <div className="text-center mb-4">
              <h3 className="font-bold text-lg">AURA UNIVERSITY LIBRARY</h3>
              <p className="text-xs text-muted">Official Issue Receipt • #{selectedItem.id}</p>
            </div>
            <div className="divider my-2"></div>
            <div className="receipt-row"><span>Book Title:</span> <span className="font-bold">{selectedItem.bookTitle}</span></div>
            <div className="receipt-row"><span>ISBN:</span> <span>{selectedItem.bookIsbn}</span></div>
            <div className="receipt-row"><span>Issued To:</span> <span className="font-bold">{selectedItem.userName}</span></div>
            <div className="receipt-row"><span>Issue Date:</span> <span>{selectedItem.issueDate}</span></div>
            <div className="receipt-row"><span>Return Due Date:</span> <span className="font-bold text-primary">{selectedItem.dueDate}</span></div>
            <div className="divider my-2"></div>
            <div className="barcode-simulation">
              ||| | |||| | ||||| ||| |||| || |
              <div className="text-xs text-center mt-1">{selectedItem.id}</div>
            </div>
          </div>
        )}
      </Modal>

      <style>{`
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .gap-3 { gap: 0.75rem; }
        .gap-4 { gap: 1rem; }
        .my-2 { margin-top: 0.5rem; margin-bottom: 0.5rem; }

        .receipt-slip {
          background-color: var(--bg-app);
          padding: 1.5rem;
          border-radius: var(--radius-md);
          border: 1px dashed var(--border-color);
        }

        .receipt-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.84rem;
          margin-bottom: 0.35rem;
        }

        .barcode-simulation {
          text-align: center;
          font-family: monospace;
          letter-spacing: 4px;
          font-size: 1.25rem;
          margin-top: 1rem;
          color: var(--text-main);
        }
      `}</style>
    </div>
  );
}
