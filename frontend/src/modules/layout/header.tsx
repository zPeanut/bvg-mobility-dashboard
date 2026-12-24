export default function header({ status }: { status: string }) {
    return (
      <header className = "header">

          <div className="header-info">
              <h1 className = "header-title">BDSPRO | BVG Mobility Dashboard</h1>
              <span className = "header-status" role = "status">{status}</span>
          </div>

      </header>
    );
}