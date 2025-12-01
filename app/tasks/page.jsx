// 'use client';

// import { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import {
//   fetchTasks,
//   createTask,
//   updateTask,
//   deleteTask,
//   setFilter,
// } from '../store/slices/taskSlice';
// import {
//   Plus,
//   Trash2,
//   Edit,
//   Image as ImageIcon,
//   X,
//   Check,
//   Clock,
//   AlertCircle,
//   Filter,
// } from 'lucide-react';

// export default function TasksPage() {
//   const dispatch = useDispatch();
//   const { tasks, loading, error, filter } = useSelector((state) => state.tasks);
  
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingTask, setEditingTask] = useState(null);
//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     imageUrl: '',
//     status: 'pending',
//   });

//   useEffect(() => {
//     dispatch(fetchTasks());
//   }, [dispatch]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (editingTask) {
//       await dispatch(updateTask({ id: editingTask._id, updates: formData }));
//     } else {
//       await dispatch(createTask(formData));
//     }
    
//     handleCloseModal();
//   };

//   const handleEdit = (task) => {
//     setEditingTask(task);
//     setFormData({
//       title: task.title,
//       description: task.description,
//       imageUrl: task.imageUrl || '',
//       status: task.status,
//     });
//     setIsModalOpen(true);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this task?')) {
//       await dispatch(deleteTask(id));
//     }
//   };

//   const handleStatusChange = async (task, newStatus) => {
//     await dispatch(updateTask({ 
//       id: task._id, 
//       updates: { status: newStatus } 
//     }));
//   };

//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setEditingTask(null);
//     setFormData({
//       title: '',
//       description: '',
//       imageUrl: '',
//       status: 'pending',
//     });
//   };

//   const filteredTasks = tasks.filter((task) => {
//     if (filter === 'all') return true;
//     return task.status === filter;
//   });

//   const getStatusBadge = (status) => {
//     const styles = {
//       pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
//       'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
//       completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
//     };
    
//     const icons = {
//       pending: <AlertCircle className="w-3 h-3" />,
//       'in-progress': <Clock className="w-3 h-3" />,
//       completed: <Check className="w-3 h-3" />,
//     };
    
//     return (
//       <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
//         {icons[status]}
//         {status.replace('-', ' ')}
//       </span>
//     );
//   };

//   const stats = {
//     all: tasks.length,
//     pending: tasks.filter(t => t.status === 'pending').length,
//     'in-progress': tasks.filter(t => t.status === 'in-progress').length,
//     completed: tasks.filter(t => t.status === 'completed').length,
//   };

//   return (
//     <div>
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h1 className="text-3xl font-bold">Tasks</h1>
//           <p className="text-muted-foreground mt-1">
//             Manage and track your tasks efficiently
//           </p>
//         </div>
//         <button
//           onClick={() => setIsModalOpen(true)}
//           className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
//         >
//           <Plus className="w-5 h-5" />
//           Add Task
//         </button>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
//         {[
//           { label: 'All Tasks', value: stats.all, filter: 'all', color: 'bg-gray-500' },
//           { label: 'Pending', value: stats.pending, filter: 'pending', color: 'bg-yellow-500' },
//           { label: 'In Progress', value: stats['in-progress'], filter: 'in-progress', color: 'bg-blue-500' },
//           { label: 'Completed', value: stats.completed, filter: 'completed', color: 'bg-green-500' },
//         ].map((stat) => (
//           <button
//             key={stat.filter}
//             onClick={() => dispatch(setFilter(stat.filter))}
//             className={`p-4 bg-card border rounded-xl text-left transition hover:shadow-md ${
//               filter === stat.filter ? 'ring-2 ring-primary' : ''
//             }`}
//           >
//             <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center text-white font-bold mb-2`}>
//               {stat.value}
//             </div>
//             <p className="text-sm text-muted-foreground">{stat.label}</p>
//           </button>
//         ))}
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div className="mb-4 p-4 bg-destructive/10 text-destructive rounded-lg flex items-center gap-2">
//           <AlertCircle className="w-5 h-5" />
//           {error}
//         </div>
//       )}

//       {/* Loading State */}
//       {loading && tasks.length === 0 ? (
//         <div className="text-center py-12">
//           <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
//           <p className="text-muted-foreground">Loading tasks...</p>
//         </div>
//       ) : (
//         <>
//           {/* Tasks Grid */}
//           {filteredTasks.length === 0 ? (
//             <div className="text-center py-12 bg-card border border-border rounded-2xl">
//               <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
//                 <Filter className="w-8 h-8 text-muted-foreground" />
//               </div>
//               <h3 className="text-lg font-semibold mb-2">No tasks found</h3>
//               <p className="text-muted-foreground mb-4">
//                 {filter === 'all' 
//                   ? 'Create your first task to get started' 
//                   : `No ${filter.replace('-', ' ')} tasks`}
//               </p>
//               {filter === 'all' && (
//                 <button
//                   onClick={() => setIsModalOpen(true)}
//                   className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
//                 >
//                   <Plus className="w-5 h-5" />
//                   Add Your First Task
//                 </button>
//               )}
//             </div>
//           ) : (
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {filteredTasks.map((task) => (
//                 <div
//                   key={task._id}
//                   className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition group"
//                 >
//                   {/* Task Image */}
//                   {task.imageUrl ? (
//                     <div className="h-48 overflow-hidden bg-muted">
//                       <img
//                         src={task.imageUrl}
//                         alt={task.title}
//                         className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
//                         onError={(e) => {
//                           e.target.style.display = 'none';
//                         }}
//                       />
//                     </div>
//                   ) : (
//                     <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
//                       <ImageIcon className="w-12 h-12 text-muted-foreground" />
//                     </div>
//                   )}

//                   <div className="p-5">
//                     {/* Status Badge */}
//                     <div className="mb-3">
//                       {getStatusBadge(task.status)}
//                     </div>

//                     {/* Title */}
//                     <h3 className="font-bold text-lg mb-2 line-clamp-2">
//                       {task.title}
//                     </h3>

//                     {/* Description */}
//                     <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
//                       {task.description}
//                     </p>

//                     {/* Actions */}
//                     <div className="flex items-center gap-2 pt-4 border-t border-border">
//                       {/* Status Quick Actions */}
//                       <div className="flex gap-1 flex-1">
//                         {task.status !== 'pending' && (
//                           <button
//                             onClick={() => handleStatusChange(task, 'pending')}
//                             className="p-2 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 rounded-lg transition"
//                             title="Mark as Pending"
//                           >
//                             <AlertCircle className="w-4 h-4 text-yellow-600" />
//                           </button>
//                         )}
//                         {task.status !== 'in-progress' && (
//                           <button
//                             onClick={() => handleStatusChange(task, 'in-progress')}
//                             className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition"
//                             title="Mark as In Progress"
//                           >
//                             <Clock className="w-4 h-4 text-blue-600" />
//                           </button>
//                         )}
//                         {task.status !== 'completed' && (
//                           <button
//                             onClick={() => handleStatusChange(task, 'completed')}
//                             className="p-2 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition"
//                             title="Mark as Completed"
//                           >
//                             <Check className="w-4 h-4 text-green-600" />
//                           </button>
//                         )}
//                       </div>

//                       {/* Edit & Delete */}
//                       <button
//                         onClick={() => handleEdit(task)}
//                         className="p-2 hover:bg-muted rounded-lg transition"
//                         title="Edit"
//                       >
//                         <Edit className="w-4 h-4" />
//                       </button>
//                       <button
//                         onClick={() => handleDelete(task._id)}
//                         className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition"
//                         title="Delete"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </>
//       )}

//       {/* Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//           <div className="bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//             {/* Modal Header */}
//             <div className="flex items-center justify-between p-6 border-b border-border">
//               <h2 className="text-2xl font-bold">
//                 {editingTask ? 'Edit Task' : 'Create New Task'}
//               </h2>
//               <button
//                 onClick={handleCloseModal}
//                 className="p-2 hover:bg-muted rounded-lg transition"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             {/* Modal Body */}
//             <form onSubmit={handleSubmit} className="p-6 space-y-5">
//               {/* Title */}
//               <div>
//                 <label className="block text-sm font-medium mb-2">
//                   Title <span className="text-destructive">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.title}
//                   onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//                   className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background"
//                   placeholder="Enter task title"
//                   required
//                 />
//               </div>

//               {/* Description */}
//               <div>
//                 <label className="block text-sm font-medium mb-2">
//                   Description <span className="text-destructive">*</span>
//                 </label>
//                 <textarea
//                   value={formData.description}
//                   onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                   className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background min-h-[120px] resize-none"
//                   placeholder="Enter task description"
//                   required
//                 />
//               </div>

//               {/* Image URL */}
//               <div>
//                 <label className="block text-sm font-medium mb-2">
//                   Image URL
//                 </label>
//                 <input
//                   type="url"
//                   value={formData.imageUrl}
//                   onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
//                   className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background"
//                   placeholder="https://example.com/image.jpg"
//                 />
//                 <p className="text-xs text-muted-foreground mt-1">
//                   Right-click an image and select "Copy image address"
//                 </p>
//                 {formData.imageUrl && (
//                   <div className="mt-3 rounded-lg overflow-hidden border border-border">
//                     <img
//                       src={formData.imageUrl}
//                       alt="Preview"
//                       className="w-full h-48 object-cover"
//                       onError={(e) => {
//                         e.target.src = '';
//                         e.target.style.display = 'none';
//                       }}
//                     />
//                   </div>
//                 )}
//               </div>

//               {/* Status */}
//               <div>
//                 <label className="block text-sm font-medium mb-2">Status</label>
//                 <div className="grid grid-cols-3 gap-3">
//                   {['pending', 'in-progress', 'completed'].map((status) => (
//                     <button
//                       key={status}
//                       type="button"
//                       onClick={() => setFormData({ ...formData, status })}
//                       className={`p-3 rounded-lg border-2 transition font-medium text-sm ${
//                         formData.status === status
//                           ? 'border-primary bg-primary/10'
//                           : 'border-border hover:border-primary/50'
//                       }`}
//                     >
//                       {status.replace('-', ' ')}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Actions */}
//               <div className="flex gap-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={handleCloseModal}
//                   className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition font-medium"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
//                 >
//                   {editingTask ? 'Update Task' : 'Create Task'}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  setFilter,
} from '../store/slices/taskSlice';
import {
  Plus,
  Trash2,
  Edit,
  Eye,
  Image as ImageIcon,
  X,
  Check,
  Clock,
  AlertCircle,
  Filter as FilterIcon,
  Search,
  Calendar,
} from 'lucide-react';

export default function TasksPage() {
  const dispatch = useDispatch();
  const { tasks, loading, error, filter } = useSelector((state) => state.tasks);
  
  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  
  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Form Data
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    status: 'pending',
  });

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  // Filter and Search Logic
  const filteredTasks = tasks.filter((task) => {
    // Status filter
    if (statusFilter !== 'all' && task.status !== statusFilter) {
      return false;
    }
    
    // Search by title or description
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = task.title.toLowerCase().includes(query);
      const matchesDescription = task.description.toLowerCase().includes(query);
      if (!matchesTitle && !matchesDescription) {
        return false;
      }
    }
    
    // Date filter
    if (dateFilter) {
      const taskDate = new Date(task.createdAt).toISOString().split('T')[0];
      if (taskDate !== dateFilter) {
        return false;
      }
    }
    
    return true;
  });

  // Create Task Handler
  const handleCreateTask = async (e) => {
    e.preventDefault();
    await dispatch(createTask(formData));
    handleCloseCreateModal();
  };

  // Edit Task Handler
  const handleUpdateTask = async (e) => {
    e.preventDefault();
    await dispatch(updateTask({ 
      id: selectedTask._id, 
      updates: formData 
    }));
    handleCloseEditModal();
  };

  // Delete Task Handler
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await dispatch(deleteTask(id));
    }
  };

  // Status Quick Change
  const handleStatusChange = async (task, newStatus) => {
    await dispatch(updateTask({ 
      id: task._id, 
      updates: { status: newStatus } 
    }));
  };

  // Modal Handlers
  const handleOpenCreateModal = () => {
    setFormData({
      title: '',
      description: '',
      imageUrl: '',
      status: 'pending',
    });
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
    setFormData({
      title: '',
      description: '',
      imageUrl: '',
      status: 'pending',
    });
  };

  const handleOpenEditModal = (task) => {
    setSelectedTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      imageUrl: task.imageUrl || '',
      status: task.status,
    });
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedTask(null);
    setFormData({
      title: '',
      description: '',
      imageUrl: '',
      status: 'pending',
    });
  };

  const handleOpenViewModal = (task) => {
    setSelectedTask(task);
    setIsViewModalOpen(true);
  };

  const handleCloseViewModal = () => {
    setIsViewModalOpen(false);
    setSelectedTask(null);
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSearchQuery('');
    setDateFilter('');
    setStatusFilter('all');
  };

  // Status Badge Component
  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    };
    
    const icons = {
      pending: <AlertCircle className="w-3 h-3" />,
      'in-progress': <Clock className="w-3 h-3" />,
      completed: <Check className="w-3 h-3" />,
    };
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {icons[status]}
        {status.replace('-', ' ')}
      </span>
    );
  };

  // Format Date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Stats
  const stats = {
    all: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    'in-progress': tasks.filter(t => t.status === 'in-progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Tasks</h1>
            <p className="text-muted-foreground mt-1">
              Manage and track your tasks efficiently
            </p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
          >
            <Plus className="w-5 h-5" />
            Add Task
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'All Tasks', value: stats.all, filter: 'all', color: 'bg-gray-500' },
            { label: 'Pending', value: stats.pending, filter: 'pending', color: 'bg-yellow-500' },
            { label: 'In Progress', value: stats['in-progress'], filter: 'in-progress', color: 'bg-blue-500' },
            { label: 'Completed', value: stats.completed, filter: 'completed', color: 'bg-green-500' },
          ].map((stat) => (
            <button
              key={stat.filter}
              onClick={() => setStatusFilter(stat.filter)}
              className={`p-4 bg-card border rounded-xl text-left transition hover:shadow-md ${
                statusFilter === stat.filter ? 'ring-2 ring-primary' : ''
              }`}
            >
              <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center text-white font-bold mb-2`}>
                {stat.value}
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </button>
          ))}
        </div>

        {/* Search and Filter Section */}
        <div className="bg-card border rounded-xl p-4 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search by Title */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by title or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background"
              />
            </div>

            {/* Filter by Date */}
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background"
              />
            </div>

            {/* Clear Filters */}
            <button
              onClick={handleClearFilters}
              className="flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition font-medium"
            >
              <X className="w-5 h-5" />
              Clear Filters
            </button>
          </div>
          
          {/* Active Filters Display */}
          {(searchQuery || dateFilter || statusFilter !== 'all') && (
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                  Search: "{searchQuery}"
                </span>
              )}
              {dateFilter && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                  Date: {formatDate(dateFilter)}
                </span>
              )}
              {statusFilter !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                  Status: {statusFilter.replace('-', ' ')}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-destructive/10 text-destructive rounded-lg flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && tasks.length === 0 ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-muted-foreground">Loading tasks...</p>
          </div>
        ) : (
          <>
            {/* Tasks Grid */}
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12 bg-card border border-border rounded-2xl">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <FilterIcon className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No tasks found</h3>
                <p className="text-muted-foreground mb-4">
                  {tasks.length === 0 
                    ? 'Create your first task to get started' 
                    : 'Try adjusting your filters'}
                </p>
                {tasks.length === 0 && (
                  <button
                    onClick={handleOpenCreateModal}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                  >
                    <Plus className="w-5 h-5" />
                    Add Your First Task
                  </button>
                )}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTasks.map((task) => (
                  <div
                    key={task._id}
                    className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition group"
                  >
                    {/* Task Image */}
                    {task.imageUrl ? (
                      <div className="h-48 overflow-hidden bg-muted">
                        <img
                          src={task.imageUrl}
                          alt={task.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                        <ImageIcon className="w-12 h-12 text-muted-foreground" />
                      </div>
                    )}

                    <div className="p-5">
                      {/* Status Badge & Date */}
                      <div className="flex items-center justify-between mb-3">
                        {getStatusBadge(task.status)}
                        <span className="text-xs text-muted-foreground">
                          {formatDate(task.createdAt)}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">
                        {task.title}
                      </h3>

                      {/* Description */}
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                        {task.description}
                      </p>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 pt-4 border-t border-border">
                        <button
                          onClick={() => handleOpenViewModal(task)}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-500/10 text-blue-600 rounded-lg hover:bg-blue-500/20 transition font-medium text-sm"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>
                        <button
                          onClick={() => handleOpenEditModal(task)}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition font-medium text-sm"
                          title="Edit Task"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(task._id)}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition font-medium text-sm"
                          title="Delete Task"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Create Task Modal */}
        {isCreateModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-2xl font-bold">Create New Task</h2>
                <button
                  onClick={handleCloseCreateModal}
                  className="p-2 hover:bg-muted rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateTask} className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Title <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background"
                    placeholder="Enter task title"
                    required
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Description <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background min-h-[120px] resize-none"
                    placeholder="Enter task description"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background"
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.imageUrl && (
                    <div className="mt-3 rounded-lg overflow-hidden border border-border">
                      <img
                        src={formData.imageUrl}
                        alt="Preview"
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          e.target.src = '';
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Status</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['pending', 'in-progress', 'completed'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setFormData({ ...formData, status })}
                        className={`p-3 rounded-lg border-2 transition font-medium text-sm ${
                          formData.status === status
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        {status.replace('-', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseCreateModal}
                    className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
                  >
                    Create Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Task Modal */}
        {isEditModalOpen && selectedTask && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-2xl font-bold">Edit Task</h2>
                <button
                  onClick={handleCloseEditModal}
                  className="p-2 hover:bg-muted rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleUpdateTask} className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Title <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background"
                    placeholder="Enter task title"
                    required
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Description <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background min-h-[120px] resize-none"
                    placeholder="Enter task description"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-background"
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.imageUrl && (
                    <div className="mt-3 rounded-lg overflow-hidden border border-border">
                      <img
                        src={formData.imageUrl}
                        alt="Preview"
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          e.target.src = '';
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Status</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['pending', 'in-progress', 'completed'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setFormData({ ...formData, status })}
                        className={`p-3 rounded-lg border-2 transition font-medium text-sm ${
                          formData.status === status
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        {status.replace('-', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseEditModal}
                    className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
                  >
                    Update Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* View Task Modal */}
        {isViewModalOpen && selectedTask && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-2xl font-bold">Task Details</h2>
                <button
                  onClick={handleCloseViewModal}
                  className="p-2 hover:bg-muted rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Image */}
                {selectedTask.imageUrl ? (
                  <div className="rounded-xl overflow-hidden border border-border">
                    <img
                      src={selectedTask.imageUrl}
                      alt={selectedTask.title}
                      className="w-full h-64 object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                ) : (
                  <div className="h-64 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center rounded-xl">
                    <ImageIcon className="w-16 h-16 text-muted-foreground" />
                  </div>
                )}

                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Title
                  </label>
                  <h3 className="text-2xl font-bold">{selectedTask.title}</h3>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Description
                  </label>
                  <p className="text-base leading-relaxed">{selectedTask.description}</p>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Status
                  </label>
                  {getStatusBadge(selectedTask.status)}
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Created At
                    </label>
                    <p className="text-base">{formatDate(selectedTask.createdAt)}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Updated At
                    </label>
                    <p className="text-base">{formatDate(selectedTask.updatedAt)}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <button
                    onClick={() => {
                      handleCloseViewModal();
                      handleOpenEditModal(selectedTask);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
                  >
                    <Edit className="w-4 h-4" />
                    Edit Task
                  </button>
                  <button
                    onClick={() => {
                      handleCloseViewModal();
                      handleDelete(selectedTask._id);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition font-medium"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Task
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}