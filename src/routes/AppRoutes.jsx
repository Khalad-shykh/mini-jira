// routes/AppRoutes.jsx

import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";

import Dashboard from "../pages/Dashboard";
import Projects from "../pages/Projects";
import Board from "../pages/Board";
import Settings from "../pages/Settings";

const AppRoutes = () => {
    return (
        <Routes>

            <Route
                path="/"
                element={
                    <Layout>
                        <Dashboard />
                    </Layout>
                }
            />

            <Route
                path="/projects"
                element={
                    <Layout>
                        <Projects />
                    </Layout>
                }
            />

            <Route
                path="/board"
                element={
                    <Layout>
                        <Board />
                    </Layout>
                }
            />

            <Route
                path="/settings"
                element={
                    <Layout>
                        <Settings />
                    </Layout>
                }
            />

        </Routes>
    );
};

export default AppRoutes;