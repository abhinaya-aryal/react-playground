import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import TravelPlan from "./TravelPlan";
import MailClient from "./MailClient";
import SyncedInputs from "./SyncedInputs";
import FilterableList from "./FilterableList";
import Messenger from "./Messenger";
import Context from "./Context";
import Chat from "./Chat";
import VideoPlayer from "./VideoPlayer";
import CatFriends from "./CatFriends";
import FetchEffects from "./FetchEffects";
import TodoList from "./TodoList";
import Timer from "./Timer";
import UseOnlineStatus from "./UseOnlineStatus";
import Counter from "./Counter";
import "./index.css";
import Canvas from "./Canvas";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Canvas />
    <div className="container" id="updateBg">
      <Counter />
    </div>
    <div className="container">
      <UseOnlineStatus />
    </div>
    <div className="container">
      <Timer />
    </div>
    <div className="container">
      <TodoList />
    </div>
    <div className="container">
      <FetchEffects />
    </div>
    <div className="container">
      <CatFriends />
    </div>
    <div className="container">
      <VideoPlayer />
    </div>
    <div className="container">
      <Chat />
    </div>
    <div className="container">
      <Context />
    </div>
    <div className="container">
      <Messenger />
    </div>
    <div className="container">
      <FilterableList />
    </div>
    <div className="container">
      <SyncedInputs />
    </div>
    <div className="container">
      <MailClient />
    </div>
    <div className="container">
      <TravelPlan />
    </div>
  </StrictMode>,
);
