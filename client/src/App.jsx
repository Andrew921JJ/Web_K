// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import { NotificationProvider } from './components/Notification';
// import Header from './components/Header';
// import Footer from './components/Footer';
// import ProtectedRoute from './components/ProtectedRoute';
// import AdminRoute from './components/AdminRoute';
// import HomePage from './pages/HomePage';
// import CoursesPage from './pages/CoursesPage';
// import FeaturesPage from './pages/FeaturesPage';
// import ContactsPage from './pages/ContactsPage';
// import DashboardPage from './pages/DashboardPage';
// import AdminDashboard from './pages/AdminDashboard';
// import AdminCourses from './pages/AdminCourses';
// import AdminOrders from './pages/AdminOrders';
// import AdminMessages from './pages/AdminMessages';
// import AdminUsers from './pages/AdminUsers';
// import LoginPage from './pages/LoginPage';
// import RegisterPage from './pages/RegisterPage';


// import CoursePage from './pages/CoursePage';

// function AppLayout({ children }) {
//   return (
//     <>
//       <Header />
//       {children}
//       <Footer />
//     </>
//   );
// }

// function AuthLayout({ children }) {
//   return <>{children}</>;
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <NotificationProvider>
//           <Routes>
//             <Route path="/login" element={<AuthLayout><LoginPage /></AuthLayout>} />
//             <Route path="/register" element={<AuthLayout><RegisterPage /></AuthLayout>} />

//             <Route path="/" element={<AppLayout><HomePage /></AppLayout>} />
//             <Route path="/courses" element={<AppLayout><CoursesPage /></AppLayout>} />
//             <Route path="/features" element={<AppLayout><FeaturesPage /></AppLayout>} />
//             <Route path="/contacts" element={<AppLayout><ContactsPage /></AppLayout>} />
//             <Route
//               path="/dashboard"
//               element={
//                 <AppLayout>
//                   <ProtectedRoute>
//                     <DashboardPage />
//                   </ProtectedRoute>
//                 </AppLayout>
//               }
//             />

//             <Route path="/courses/:id" element={<AppLayout><CoursePage /></AppLayout>} />

//             <Route
//               path="/admin"
//               element={
//                 <AppLayout>
//                   <AdminRoute>
//                     <AdminDashboard />
//                   </AdminRoute>
//                 </AppLayout>
//               }
//             />
//             <Route
//               path="/admin/courses"
//               element={
//                 <AppLayout>
//                   <AdminRoute>
//                     <AdminCourses />
//                   </AdminRoute>
//                 </AppLayout>
//               }
//             />
//             <Route
//               path="/admin/orders"
//               element={
//                 <AppLayout>
//                   <AdminRoute>
//                     <AdminOrders />
//                   </AdminRoute>
//                 </AppLayout>
//               }
//             />
//             <Route
//               path="/admin/messages"
//               element={
//                 <AppLayout>
//                   <AdminRoute>
//                     <AdminMessages />
//                   </AdminRoute>
//                 </AppLayout>
//               }
//             />
//             <Route
//               path="/admin/users"
//               element={
//                 <AppLayout>
//                   <AdminRoute>
//                     <AdminUsers />
//                   </AdminRoute>
//                 </AppLayout>
//               }
//             />
//           </Routes>
//         </NotificationProvider>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }


import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './components/Notification';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import FeaturesPage from './pages/FeaturesPage';
import ContactsPage from './pages/ContactsPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminCourses from './pages/AdminCourses';
import AdminLessons from './pages/AdminLessons';
import AdminOrders from './pages/AdminOrders';
import AdminMessages from './pages/AdminMessages';
import AdminUsers from './pages/AdminUsers';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CoursePage from './pages/CoursePage';

function AppLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

function AuthLayout({ children }) {
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            <Route path="/login" element={<AuthLayout><LoginPage /></AuthLayout>} />
            <Route path="/register" element={<AuthLayout><RegisterPage /></AuthLayout>} />

            <Route path="/" element={<AppLayout><HomePage /></AppLayout>} />
            <Route path="/courses" element={<AppLayout><CoursesPage /></AppLayout>} />
            <Route path="/courses/:id" element={<AppLayout><CoursePage /></AppLayout>} />
            <Route path="/features" element={<AppLayout><FeaturesPage /></AppLayout>} />
            <Route path="/contacts" element={<AppLayout><ContactsPage /></AppLayout>} />
            
            <Route
              path="/dashboard"
              element={
                <AppLayout>
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                </AppLayout>
              }
            />

            {/* Админ маршруты */}
            <Route
              path="/admin"
              element={
                <AppLayout>
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                </AppLayout>
              }
            />
            <Route
              path="/admin/courses"
              element={
                <AppLayout>
                  <AdminRoute>
                    <AdminCourses />
                  </AdminRoute>
                </AppLayout>
              }
            />
            <Route
              path="/admin/courses/:courseId/lessons"
              element={
                <AppLayout>
                  <AdminRoute>
                    <AdminLessons />
                  </AdminRoute>
                </AppLayout>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <AppLayout>
                  <AdminRoute>
                    <AdminOrders />
                  </AdminRoute>
                </AppLayout>
              }
            />
            <Route
              path="/admin/messages"
              element={
                <AppLayout>
                  <AdminRoute>
                    <AdminMessages />
                  </AdminRoute>
                </AppLayout>
              }
            />
            <Route
              path="/admin/users"
              element={
                <AppLayout>
                  <AdminRoute>
                    <AdminUsers />
                  </AdminRoute>
                </AppLayout>
              }
            />
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}