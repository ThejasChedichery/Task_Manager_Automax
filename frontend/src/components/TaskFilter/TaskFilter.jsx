function TaskFilter({ onFilterChange, activeFilter }) {

    const handleFilterClick = (status) => {
        onFilterChange(status)
    }

    return (
        <div className="card mb-4">
            <div className="card-body">
                <h5 className="card-title">Filter Tasks</h5>
                <div className="btn-group" role="group">
                    <button
                        type="button"
                        className={`btn ${activeFilter === '' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => handleFilterClick('')}
                    >
                        All
                    </button>
                    <button
                        type="button"
                        className={`btn ${activeFilter === 'pending' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => handleFilterClick('pending')}
                    >
                        Pending
                    </button>
                    <button
                        type="button"
                        className={`btn ${activeFilter === 'in-progress' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => handleFilterClick('in-progress')}
                    >
                        In Progress
                    </button>
                    <button
                        type="button"
                        className={`btn ${activeFilter === 'completed' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => handleFilterClick('completed')}
                    >
                        Completed
                    </button>
                </div>
            </div>
        </div>
    )
}

export default TaskFilter
