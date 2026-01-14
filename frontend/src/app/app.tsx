import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeScreen from "../screens/homescreen";
import Dashboard from "../screens/dashboard";
import HistoryScreen from "../screens/historyScreen";
// import DailyGoal from "../screens/dailygoal";
// import CreateFocus from "../screens/focus";
import LoginScreen from "../screens/auth/login";
import SignupScreen from "../screens/auth/signup";
// import MyNotes from "../screens/notes/mynotes";
import MyTodoScreen from "../screens/notes/todo";


export const Screen = {
    home: "/",
    login: "/login",
    createAccount: "/create",
    dashboard: "/dashboard",
    timer: "/timer",
}


export default function App() {
    return(
        <BrowserRouter>
            <Routes>
                <Route path={Screen.home} element={ <HomeScreen /> }/>
               <Route path={Screen.login} element={<LoginScreen />} />
                <Route path={Screen.createAccount} element={<SignupScreen />} />
                <Route path={Screen.dashboard} element={ <Dashboard /> }/>
                {/* <Route path="/timer" element={ <FocusTimer /> }/> */}
                {/* <Route path="/goal" element={ <DailyGoal /> }/> */}
                <Route path="/history" element={ <HistoryScreen /> }/>
                <Route path="/todos" element={ <MyTodoScreen /> }/>

            </Routes>
        </BrowserRouter>
    )
}