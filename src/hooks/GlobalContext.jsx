import { createContext, useState } from "react";


const GlobalContext = createContext()

export const DataProvider = ({ children }) => {

    const [selectedSource, setSelectedSource] = useState("");
    const [conversationId, setConversationId] = useState("");

    console.log("conversationId",conversationId)

    const handleSelectSource = (source) => {
        localStorage.setItem("selected_source", source);
        setSelectedSource(source); // ✅ Trigger re-render
    };

    return (
        <GlobalContext.Provider
            value={{
                selectedSource,
                setSelectedSource,
                handleSelectSource,
                conversationId,
                setConversationId
            }}>
            {children}
        </GlobalContext.Provider>

    )
}

export default GlobalContext