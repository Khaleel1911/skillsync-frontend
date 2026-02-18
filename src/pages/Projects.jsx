import { useEffect, useState } from "react";
import api from "../api/axios";
import ProjectCard from "../components/ProjectCard";
import { Search, Filter, Loader, Zap, Users, Target } from "lucide-react";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: "all",
  });

  useEffect(() => {
    const loadProjects = async () => {
      setError("");
      setLoading(true);
      try {
        const response = await api.get("/api/projects?includeAll=true");
        const projectsData = response.data?.data?.projects || [];
        setProjects(projectsData);
        setFilteredProjects(projectsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let result = projects;

    // Search filter
    if (searchQuery.trim()) {
      result = result.filter(
        (project) =>
          project.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.requiredRoles?.some((role) =>
            (role.requiredSkills || []).some((skill) =>
              skill.toLowerCase().includes(searchQuery.toLowerCase())
            )
          )
      );
    }

    // Status filter
    if (filters.status !== "all") {
      result = result.filter((project) => {
        const normalizedStatus = project.projectStatus?.toLowerCase().replace(/\s+/g, "-");
        return normalizedStatus === filters.status;
      });
    }

    setFilteredProjects(result);
  }, [searchQuery, filters, projects]);

  const handleFilterChange = (value) => {
    setFilters({ status: value });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-primary)]/10 mb-4">
            <Loader size={32} className="text-[var(--color-primary)] animate-spin" />
          </div>
          <p className="text-[var(--color-muted)] text-sm">Loading amazing projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex flex-col gap-2 mb-6">
            <h1 className="text-4xl font-bold text-[var(--color-text)]">Browse Projects</h1>
            <p className="text-[var(--color-muted)] text-lg">
              Discover and join amazing projects from your college community
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-[var(--color-border)] shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-[var(--color-primary)]/10">
                  <Target size={20} className="text-[var(--color-primary)]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted)] uppercase">Total Projects</p>
                  <p className="text-2xl font-bold text-[var(--color-text)]">{projects.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-[var(--color-border)] shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-[var(--color-primary)]/10">
                  <Zap size={20} className="text-[var(--color-primary)]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted)] uppercase">Active</p>
                  <p className="text-2xl font-bold text-[var(--color-text)]">
                    {projects.filter(
                      (p) => p.projectStatus?.toLowerCase().replace(/\s+/g, "-") === "open"
                    ).length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-[var(--color-border)] shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-[var(--color-primary)]/10">
                  <Users size={20} className="text-[var(--color-primary)]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted)] uppercase">Results</p>
                  <p className="text-2xl font-bold text-[var(--color-text)]">{filteredProjects.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)] pointer-events-none z-10"
                size={20}
                stroke="currentColor"
              />
            <input
              type="text"
              placeholder="Search projects by title, skills, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-[var(--color-border)] bg-white/80 backdrop-blur-xl text-[var(--color-text)] placeholder-[var(--color-muted)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:bg-white"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Status Filter */}
            <div className="flex-1">
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-white/80 backdrop-blur-xl text-[var(--color-text)] text-sm transition-all duration-300 focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            {/* Clear Filters Button */}
            {(searchQuery || filters.status !== "all") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setFilters({ status: "all" });
                }}
                className="px-4 py-3 rounded-lg font-semibold text-sm text-[var(--color-primary)] bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 transition-all duration-300"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 rounded-lg bg-[var(--color-error)]/10 border border-[var(--color-error)]/20 animate-slideDown">
            <p className="text-[var(--color-error)] text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-primary)]/10 mb-4">
              <Target size={32} className="text-[var(--color-primary)]/50" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-text)] mb-2">No projects found</h3>
            <p className="text-[var(--color-muted)] max-w-md mx-auto">
              {projects.length === 0
                ? "No open projects yet. Check back soon for amazing opportunities!"
                : "Try adjusting your search or filters to find what you're looking for."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div
                key={project._id}
                style={{ animationDelay: `${index * 50}ms` }}
                className="animate-slideUp"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        )}

        {/* Results Summary */}
        {filteredProjects.length > 0 && (
          <div className="mt-12 text-center">
            <p className="text-[var(--color-muted)] text-sm">
              Showing <span className="font-bold text-[var(--color-text)]">{filteredProjects.length}</span> of{" "}
              <span className="font-bold text-[var(--color-text)]">{projects.length}</span> projects
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.5s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Projects;