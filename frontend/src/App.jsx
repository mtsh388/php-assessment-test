import VoucherForm from "./components/VoucherForm";
function App() {
  return (
    <div className="App">
      <header style={{ padding: "20px", textAlign: "center" }}>
        <h1>Airline Voucher System</h1>
      </header>
      <main style={{ maxWidth: "600px", margin: "0 auto" }}>
        <VoucherForm />
      </main>
    </div>
  );
}

export default App;
