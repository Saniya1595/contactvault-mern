import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

export default function App() {
  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h2 className="text-center mb-3">📇 ContactVault</h2>
      <ContactForm />
      <ContactList />
    </div>
  );
}
