export const PhpSpecific = ({ children }) => {
    const [code, setCode] = useState(() => {
        if (typeof window === "undefined") {
            return "Laravel PHP";
        }
        return localStorage.getItem("code")?.replace(/"/g, "") || "Laravel PHP";
    });

    useEffect(() => {
        const handler = (event) => {
            if (event.detail?.key === "code") {
                setCode(event.detail.value?.replace(/"/g, ""));
            }
        };

        window.addEventListener("localStorageUpdate", handler);
        return () => window.removeEventListener("localStorageUpdate", handler);
    }, []);

    if (code !== "Laravel PHP") {
        return null;
    }

    return children;
};
