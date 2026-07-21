import React, { useState, useEffect, useCallback } from 'react';

// Centralized Services
import { authService } from './services/authService';
import { bookService } from './services/bookService';
import { categoryService } from './services/categoryService';
import { borrowService } from './services/borrowService';
import { userService } from './services/userService';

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
import UnauthorizedPage from './pages/UnauthorizedPage';

// Route Guard
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  // Navigation & Layout State
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);

  // Authentication State
  const [currentUser, setCurrentUser] = useState(() => authService.getCurrentUser());

  // Backend Live Data States
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [records, setRecords] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [theme, setTheme] = useState('light');

  // Loading & Error States
  const [booksLoading, setBooksLoading] = useState(false);
  const [booksError, setBooksError] = useState(null);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoriesError, setCategoriesError] = useState(null);
  const [borrowLoading, setBorrowLoading] = useState(false);
  const [borrowError, setBorrowError] = useState(null);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState(null);

  // Toasts Feedback State
  const [toasts, setToasts] = useState([]);

  // Modal Dialog States
  const [activeModal, setActiveModal] = useState(null); // 'addBook'|'editBook'|'issueBook'|'addCategory'|'editCategory'|'addUser'|'editUser'|'receipt'
  const [selectedItem, setSelectedItem] = useState(null);

  // Form Field States for Modals
  const [bookForm, setBookForm] = useState({ title: '', author: '', isbn: '', category: '', totalCopies: 5, coverImage: '', description: '' });
  const [categoryForm, setCategoryForm] = useState({ name: '', code: '', description: '' });
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'Student', phone: '', password: '' });
  const [issueForm, setIssueForm] = useState({ userId: '', bookId: '', dueDate: '' });

  // Apply Theme Attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Toast Handler
  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  }, []);

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Auth Unauthorized Listener
  useEffect(() => {
    const handleUnauthorized = () => {
      setCurrentUser(null);
      setActivePage('login');
      showToast('Session expired or invalid token. Please log in again.', 'warning');
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, [showToast]);

  // Data Loaders
  const fetchBooks = useCallback(async () => {
    if (!currentUser) return;
    setBooksLoading(true);
    setBooksError(null);
    try {
      const res = await bookService.getBooks();
      const items = res.data?.results || res.data || [];
      setBooks(items);
    } catch (err) {
      setBooksError(err.message || 'Failed to load books catalog.');
    } finally {
      setBooksLoading(false);
    }
  }, [currentUser]);

  const fetchCategories = useCallback(async () => {
    if (!currentUser) return;
    setCategoriesLoading(true);
    setCategoriesError(null);
    try {
      const res = await categoryService.getCategories();
      const items = res.data?.results || res.data || [];
      setCategories(items);
    } catch (err) {
      setCategoriesError(err.message || 'Failed to load categories.');
    } finally {
      setCategoriesLoading(false);
    }
  }, [currentUser]);

  const fetchBorrowRecords = useCallback(async () => {
    if (!currentUser) return;
    setBorrowLoading(true);
    setBorrowError(null);
    try {
      const res = await borrowService.getBorrowRecords();
      const items = res.data?.results || res.data || [];
      setRecords(items);
    } catch (err) {
      setBorrowError(err.message || 'Failed to load borrowing records.');
    } finally {
      setBorrowLoading(false);
    }
  }, [currentUser]);

  const fetchUsers = useCallback(async () => {
    if (!currentUser) return;
    setUsersLoading(true);
    setUsersError(null);
    try {
      const res = await userService.getUsers();
      const items = res.data?.results || res.data || [];
      setUsers(items);
    } catch (err) {
      setUsersError(err.message || 'Failed to load users directory.');
    } finally {
      setUsersLoading(false);
    }
  }, [currentUser]);

  // Trigger Data Loaders on Login / Active Page Change
  useEffect(() => {
    if (currentUser) {
      fetchBooks();
      fetchCategories();
      fetchBorrowRecords();
      fetchUsers();
    }
  }, [currentUser, fetchBooks, fetchCategories, fetchBorrowRecords, fetchUsers]);

  // Auth Handlers
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setActivePage('dashboard');
    showToast(`Welcome back, ${user.full_name || user.name}!`, 'success');
  };

  const handleLogout = async () => {
    await authService.logout();
    setCurrentUser(null);
    setActivePage('login');
    showToast('Signed out of library portal.', 'info');
  };

  // Quick Action Launcher from Dashboard
  const handleQuickAction = (actionType, payload) => {
    if (actionType === 'issue') {
      const availableBook = books.find(b => (b.available_copies ?? b.availableCopies ?? 0) > 0);
      const studentUser = users.find(u => u.role === 'Student');
      setIssueForm({
        userId: studentUser?.id || users[0]?.id || '',
        bookId: availableBook?.id || books[0]?.id || '',
        dueDate: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10)
      });
      setActiveModal('issueBook');
    } else if (actionType === 'addBook') {
      setBookForm({ title: '', author: '', isbn: '', category: categories[0]?.id || '', totalCopies: 5, coverImage: '', description: '' });
      setActiveModal('addBook');
    } else if (actionType === 'addUser') {
      setUserForm({ name: '', email: '', role: 'Student', phone: '', password: 'StudentPass123!' });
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
  const handleIssueSubmit = async (e) => {
    e.preventDefault();
    if (!issueForm.bookId || !issueForm.userId || !issueForm.dueDate) {
      showToast('Please fill in all required fields.', 'warning');
      return;
    }

    try {
      await borrowService.issueBook({
        student: issueForm.userId,
        book: issueForm.bookId,
        due_date: issueForm.dueDate,
        borrow_date: new Date().toISOString().slice(0, 10),
        status: 'Borrowed'
      });
      setActiveModal(null);
      showToast('Book issued successfully!', 'success');
      fetchBorrowRecords();
      fetchBooks();
    } catch (err) {
      showToast(err.message || 'Failed to issue book.', 'danger');
    }
  };

  // Book Return Handler
  const handleReturnRecord = async (record) => {
    try {
      await borrowService.returnBook(record.id);
      showToast(`Book returned successfully for record #${record.id}`, 'success');
      fetchBorrowRecords();
      fetchBooks();
    } catch (err) {
      showToast(err.message || 'Failed to return book.', 'danger');
    }
  };

  // Add Book Submit
  const handleAddBookSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: bookForm.title,
        author: bookForm.author,
        isbn: bookForm.isbn,
        category: bookForm.category ? parseInt(bookForm.category) : null,
        total_copies: parseInt(bookForm.totalCopies) || 1,
        available_copies: parseInt(bookForm.totalCopies) || 1,
        cover_image: bookForm.coverImage || ''
      };
      await bookService.createBook(payload);
      setActiveModal(null);
      showToast(`Added '${bookForm.title}' to catalog!`, 'success');
      fetchBooks();
    } catch (err) {
      showToast(err.message || 'Failed to add book.', 'danger');
    }
  };

  // Edit Book Submit
  const handleEditBookSubmit = async (e) => {
    e.preventDefault();
    if (!selectedItem) return;
    try {
      const payload = {
        title: bookForm.title,
        author: bookForm.author,
        isbn: bookForm.isbn,
        category: bookForm.category ? parseInt(bookForm.category) : null,
        total_copies: parseInt(bookForm.totalCopies) || 1,
        available_copies: parseInt(bookForm.totalCopies) || 1,
        cover_image: bookForm.coverImage || ''
      };
      await bookService.updateBook(selectedItem.id, payload);
      setActiveModal(null);
      showToast(`Updated '${bookForm.title}'!`, 'success');
      fetchBooks();
    } catch (err) {
      showToast(err.message || 'Failed to update book.', 'danger');
    }
  };

  // Delete Book Handler
  const handleDeleteBook = async (bookId) => {
    if (window.confirm("Are you sure you want to delete this book from the catalog?")) {
      try {
        await bookService.deleteBook(bookId);
        showToast('Book removed from catalog.', 'warning');
        fetchBooks();
      } catch (err) {
        showToast(err.message || 'Failed to delete book.', 'danger');
      }
    }
  };

  // Add Category Submit
  const handleAddCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      await categoryService.createCategory({
        name: categoryForm.name,
        code: categoryForm.code || categoryForm.name.slice(0, 3).toUpperCase(),
        description: categoryForm.description || ''
      });
      setActiveModal(null);
      showToast(`Category '${categoryForm.name}' created!`, 'success');
      fetchCategories();
    } catch (err) {
      showToast(err.message || 'Failed to create category.', 'danger');
    }
  };

  // Edit Category Submit
  const handleEditCategorySubmit = async (e) => {
    e.preventDefault();
    if (!selectedItem) return;
    try {
      await categoryService.updateCategory(selectedItem.id, {
        name: categoryForm.name,
        code: categoryForm.code || categoryForm.name.slice(0, 3).toUpperCase(),
        description: categoryForm.description || ''
      });
      setActiveModal(null);
      showToast(`Updated category '${categoryForm.name}'!`, 'success');
      fetchCategories();
    } catch (err) {
      showToast(err.message || 'Failed to update category.', 'danger');
    }
  };

  // Delete Category Handler
  const handleDeleteCategory = async (catId) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await categoryService.deleteCategory(catId);
        showToast('Category deleted.', 'warning');
        fetchCategories();
      } catch (err) {
        showToast(err.message || 'Failed to delete category.', 'danger');
      }
    }
  };

  // Add User Submit
  const handleAddUserSubmit = async (e) => {
    e.preventDefault();
    try {
      await userService.createUser({
        full_name: userForm.name,
        email: userForm.email,
        phone: userForm.phone || '',
        role: userForm.role || 'Student',
        password: userForm.password || 'StudentPass123!'
      });
      setActiveModal(null);
      showToast(`Registered member ${userForm.name}!`, 'success');
      fetchUsers();
    } catch (err) {
      showToast(err.message || 'Failed to register member.', 'danger');
    }
  };

  // Edit User Submit
  const handleEditUserSubmit = async (e) => {
    e.preventDefault();
    if (!selectedItem) return;
    try {
      await userService.updateUser(selectedItem.id, {
        full_name: userForm.name,
        email: userForm.email,
        phone: userForm.phone || '',
        role: userForm.role || 'Student'
      });
      setActiveModal(null);
      showToast(`Updated member ${userForm.name}!`, 'success');
      fetchUsers();
    } catch (err) {
      showToast(err.message || 'Failed to update member.', 'danger');
    }
  };

  // Delete User Handler
  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this member account?")) {
      try {
        await userService.deleteUser(userId);
        showToast('Member account deleted.', 'warning');
        fetchUsers();
      } catch (err) {
        showToast(err.message || 'Failed to delete member.', 'danger');
      }
    }
  };

  // If user is not logged in or active page is login
  if (!currentUser || activePage === 'login') {
    return (
      <LoginPage 
        onLoginSuccess={handleLoginSuccess}
        showToast={showToast}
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
              onQuickAction={handleQuickAction}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'books' && (
            <BooksPage 
              books={books}
              categories={categories}
              loading={booksLoading}
              error={booksError}
              onRetry={fetchBooks}
              onAddBook={() => {
                setBookForm({ title: '', author: '', isbn: '', category: categories[0]?.id || '', totalCopies: 5, coverImage: '', description: '' });
                setActiveModal('addBook');
              }}
              onEditBook={(book) => {
                setBookForm({
                  title: book.title || '',
                  author: book.author || '',
                  isbn: book.isbn || '',
                  category: book.category || book.category_detail?.id || '',
                  totalCopies: book.total_copies ?? book.totalCopies ?? 1,
                  coverImage: book.cover_image || book.cover || '',
                  description: book.description || ''
                });
                setSelectedItem(book);
                setActiveModal('editBook');
              }}
              onDeleteBook={handleDeleteBook}
              onIssueBook={(book) => {
                const studentUser = users.find(u => u.role === 'Student');
                setIssueForm({
                  userId: studentUser?.id || users[0]?.id || '',
                  bookId: book.id,
                  dueDate: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10)
                });
                setActiveModal('issueBook');
              }}
            />
          )}

          {activePage === 'categories' && (
            <CategoriesPage 
              categories={categories}
              books={books}
              loading={categoriesLoading}
              error={categoriesError}
              onRetry={fetchCategories}
              onAddCategory={() => {
                setCategoryForm({ name: '', code: '', description: '' });
                setActiveModal('addCategory');
              }}
              onEditCategory={(cat) => {
                setCategoryForm({
                  name: cat.name || '',
                  code: cat.code || '',
                  description: cat.description || ''
                });
                setSelectedItem(cat);
                setActiveModal('editCategory');
              }}
              onDeleteCategory={handleDeleteCategory}
              onSelectCategory={() => {
                setActivePage('books');
              }}
            />
          )}

          {activePage === 'borrow' && (
            <BorrowRecordsPage 
              records={records}
              loading={borrowLoading}
              error={borrowError}
              onRetry={fetchBorrowRecords}
              onIssueNew={() => handleQuickAction('issue')}
              onReturnRecord={handleReturnRecord}
              onPrintReceipt={(rec) => {
                setSelectedItem(rec);
                setActiveModal('receipt');
              }}
            />
          )}

          {activePage === 'users' && (
            <ProtectedRoute 
              currentUser={currentUser} 
              allowedRoles={['Admin', 'Librarian']}
              onGoDashboard={() => setActivePage('dashboard')}
            >
              <UsersPage 
                users={users}
                loading={usersLoading}
                error={usersError}
                onRetry={fetchUsers}
                onAddUser={() => {
                  setUserForm({ name: '', email: '', role: 'Student', phone: '', password: 'StudentPass123!' });
                  setActiveModal('addUser');
                }}
                onEditUser={(user) => {
                  setUserForm({
                    name: user.full_name || user.name || '',
                    email: user.email || '',
                    role: user.role || 'Student',
                    phone: user.phone || ''
                  });
                  setSelectedItem(user);
                  setActiveModal('editUser');
                }}
                onDeleteUser={handleDeleteUser}
                onViewHistory={() => {
                  showToast('Viewing member profile.', 'info');
                }}
              />
            </ProtectedRoute>
          )}

          {activePage === 'profile' && (
            <ProfilePage 
              user={currentUser}
              onUpdateUser={setCurrentUser}
              onShowToast={showToast}
            />
          )}

          {activePage === 'settings' && (
            <ProtectedRoute 
              currentUser={currentUser} 
              allowedRoles={['Admin']}
              onGoDashboard={() => setActivePage('dashboard')}
            >
              <SettingsPage 
                settings={{ theme }}
                onSaveSettings={() => showToast('Settings saved successfully.', 'success')}
                onResetData={() => showToast('Backend database is managed by Django server.', 'info')}
                theme={theme}
                setTheme={setTheme}
                onShowToast={showToast}
              />
            </ProtectedRoute>
          )}

          {activePage === '404' && (
            <NotFoundPage onNavigate={setActivePage} />
          )}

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
              {books.map(b => (
                <option key={b.id} value={b.id}>
                  {b.title} ({b.available_copies ?? b.availableCopies ?? 0} available)
                </option>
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
                <option key={u.id} value={u.id}>
                  {u.full_name || u.name} ({u.role || 'Student'})
                </option>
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

      {/* 2. Add / Edit Book Modal */}
      <Modal
        isOpen={activeModal === 'addBook' || activeModal === 'editBook'}
        onClose={() => setActiveModal(null)}
        title={activeModal === 'editBook' ? "Edit Catalog Book" : "Catalog New Book Title"}
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
            <button 
              className="btn btn-primary" 
              onClick={activeModal === 'editBook' ? handleEditBookSubmit : handleAddBookSubmit}
            >
              {activeModal === 'editBook' ? "Update Book" : "Save Book"}
            </button>
          </>
        }
      >
        <form onSubmit={activeModal === 'editBook' ? handleEditBookSubmit : handleAddBookSubmit} className="flex flex-col gap-3">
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
                <option value="">Select Category</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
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
        </form>
      </Modal>

      {/* 3. Add / Edit Category Modal */}
      <Modal
        isOpen={activeModal === 'addCategory' || activeModal === 'editCategory'}
        onClose={() => setActiveModal(null)}
        title={activeModal === 'editCategory' ? "Edit Category" : "Add New Category"}
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
            <button 
              className="btn btn-primary" 
              onClick={activeModal === 'editCategory' ? handleEditCategorySubmit : handleAddCategorySubmit}
            >
              {activeModal === 'editCategory' ? "Update Category" : "Create Category"}
            </button>
          </>
        }
      >
        <form onSubmit={activeModal === 'editCategory' ? handleEditCategorySubmit : handleAddCategorySubmit} className="flex flex-col gap-3">
          <div className="input-group">
            <label className="input-label">Category Name</label>
            <input 
              type="text" required className="input-field" placeholder="e.g., Computer Science"
              value={categoryForm.name} onChange={e => setCategoryForm({ ...categoryForm, name: e.target.value })}
            />
          </div>
          <div className="input-group">
            <label className="input-label">Short Code</label>
            <input 
              type="text" required className="input-field" placeholder="CS"
              value={categoryForm.code} onChange={e => setCategoryForm({ ...categoryForm, code: e.target.value })}
            />
          </div>
          <div className="input-group">
            <label className="input-label">Description</label>
            <input 
              type="text" className="input-field" placeholder="Brief category description"
              value={categoryForm.description} onChange={e => setCategoryForm({ ...categoryForm, description: e.target.value })}
            />
          </div>
        </form>
      </Modal>

      {/* 4. Add / Edit User Modal */}
      <Modal
        isOpen={activeModal === 'addUser' || activeModal === 'editUser'}
        onClose={() => setActiveModal(null)}
        title={activeModal === 'editUser' ? "Edit Member Account" : "Register New University Member"}
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
            <button 
              className="btn btn-primary" 
              onClick={activeModal === 'editUser' ? handleEditUserSubmit : handleAddUserSubmit}
            >
              {activeModal === 'editUser' ? "Update Member" : "Register Member"}
            </button>
          </>
        }
      >
        <form onSubmit={activeModal === 'editUser' ? handleEditUserSubmit : handleAddUserSubmit} className="flex flex-col gap-3">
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
                <option value="Librarian">Librarian</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          </div>

          <div className="grid-2">
            <div className="input-group">
              <label className="input-label">Phone</label>
              <input 
                type="text" className="input-field"
                value={userForm.phone} onChange={e => setUserForm({ ...userForm, phone: e.target.value })}
              />
            </div>
            {activeModal === 'addUser' && (
              <div className="input-group">
                <label className="input-label">Password</label>
                <input 
                  type="password" required className="input-field"
                  value={userForm.password} onChange={e => setUserForm({ ...userForm, password: e.target.value })}
                />
              </div>
            )}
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
            <div className="receipt-row"><span>Book Title:</span> <span className="font-bold">{selectedItem.book_detail?.title || selectedItem.bookTitle}</span></div>
            <div className="receipt-row"><span>ISBN:</span> <span>{selectedItem.book_detail?.isbn || selectedItem.bookIsbn}</span></div>
            <div className="receipt-row"><span>Issued To:</span> <span className="font-bold">{selectedItem.student_detail?.full_name || selectedItem.userName}</span></div>
            <div className="receipt-row"><span>Issue Date:</span> <span>{selectedItem.borrow_date || selectedItem.issueDate}</span></div>
            <div className="receipt-row"><span>Return Due Date:</span> <span className="font-bold text-primary">{selectedItem.due_date || selectedItem.dueDate}</span></div>
            <div className="divider my-2"></div>
            <div className="barcode-simulation">
              ||| | |||| | ||||| ||| |||| || |
              <div className="text-xs text-center mt-1">#{selectedItem.id}</div>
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
