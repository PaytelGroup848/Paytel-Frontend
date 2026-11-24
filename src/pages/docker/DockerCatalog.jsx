import { useState } from "react";

import { api } from "../../services/api";
import toast from "react-hot-toast";
import { Anchor,  Loader, Search } from "lucide-react";

const DOCKER_CATALOG = [
  {
    id: "nginx",
    name: "Nginx",
    icon: (
      <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
        <path fill="#009639" d="M32 3 57 17.5v29L32 61 7 46.5v-29L32 3Z" />
        <path fill="#FFFFFF" d="M18 22h7l14 16V22h7v20h-7L25 26v16h-7V22Z" />
      </svg>
    ),
    description:
      "High-performance web server, reverse proxy, and load balancer",
    category: "Web Server",
    image: "nginx",
    tag: "latest",
    defaultPort: 80,
    popular: true,
    config: {
      ports: [{ hostPort: "80", containerPort: "80" }],
      env: [],
      restartPolicy: "always",
    },
  },

  {
    id: "mysql",
    name: "MySQL",
    icon: (
      <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
        <path
          d="M9 37c8-13 24-20 36-16 5 2 8 6 10 11-6-5-13-6-20-3-8 3-14 10-19 17"
          stroke="#00758F"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M19 45c10 5 23 1 30-8"
          stroke="#F29111"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M44 13c-2 8-8 12-15 15"
          stroke="#00758F"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M43 13c4 1 7 3 10 7"
          stroke="#F29111"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="44" cy="13" r="3" fill="#00758F" />
      </svg>
    ),
    description: "Popular open-source relational database management system",
    category: "Database",
    image: "mysql",
    tag: "8.0",
    defaultPort: 3306,
    popular: true,
    config: {
      ports: [{ hostPort: "3306", containerPort: "3306" }],
      env: [
        { key: "MYSQL_ROOT_PASSWORD", value: "root123", required: true },
        { key: "MYSQL_DATABASE", value: "app_db", required: false },
      ],
      restartPolicy: "always",
    },
  },

  {
    id: "postgres",
    name: "PostgreSQL",
    icon: (
      <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
        <path
          d="M19 18c-6 5-7 18-4 26 2 5 8 7 14 5l4-4 4 5c7 2 13-2 15-9 2-9-1-20-8-25-7-5-18-5-25 2Z"
          fill="#336791"
        />
        <path
          d="M20 19c5-5 18-6 24 0 5 5 6 15 3 22-2 6-8 8-13 6l-2-7-3 7c-6 3-12 0-14-6-3-8-2-17 5-22Z"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M23 25c2-2 5-2 7 0M37 25c2-2 5-2 7 0"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="28" cy="30" r="2" fill="#FFFFFF" />
        <circle cx="40" cy="30" r="2" fill="#FFFFFF" />
        <path
          d="M31 39c2 2 5 2 7 0"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    description: "Advanced open-source relational database",
    category: "Database",
    image: "postgres",
    tag: "latest",
    defaultPort: 5432,
    config: {
      ports: [{ hostPort: "5432", containerPort: "5432" }],
      env: [
        { key: "POSTGRES_PASSWORD", value: "postgres123", required: true },
        { key: "POSTGRES_DB", value: "app_db", required: false },
        { key: "POSTGRES_USER", value: "admin", required: false },
      ],
      restartPolicy: "always",
    },
  },

  {
    id: "redis",
    name: "Redis",
    icon: (
      <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
        <path d="m7 21 25-11 25 11-25 11L7 21Z" fill="#DC382D" />
        <path d="M7 21v10l25 12V31L7 21Z" fill="#A41E11" />
        <path d="M57 21v10L32 43V31l25-10Z" fill="#C6302B" />
        <path d="m7 34 25 12 25-12v10L32 56 7 44V34Z" fill="#A41E11" />
        <path
          d="m7 21 25 11 25-11"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity=".6"
        />
        <path d="M17 18l7-3 7 3-7 3-7-3Z" fill="#FFFFFF" />
      </svg>
    ),
    description:
      "In-memory data structure store, used as database, cache, and message broker",
    category: "Cache",
    image: "redis",
    tag: "alpine",
    defaultPort: 6379,
    popular: true,
    config: {
      ports: [{ hostPort: "6379", containerPort: "6379" }],
      env: [],
      restartPolicy: "always",
    },
  },

  {
    id: "mongodb",
    name: "MongoDB",
    icon: (
      <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
        <path
          d="M32 5c-8 12-16 23-13 37 2 8 7 12 13 15 6-3 11-7 13-15C48 28 40 17 32 5Z"
          fill="#13AA52"
        />
        <path
          d="M32 11c-2 12-2 26 0 42"
          stroke="#00684A"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M32 49c-4-5-6-11-5-18"
          stroke="#B8E6C7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    description: "NoSQL document database",
    category: "Database",
    image: "mongo",
    tag: "latest",
    defaultPort: 27017,
    config: {
      ports: [{ hostPort: "27017", containerPort: "27017" }],
      env: [
        { key: "MONGO_INITDB_ROOT_USERNAME", value: "root", required: false },
        { key: "MONGO_INITDB_ROOT_PASSWORD", value: "root123", required: true },
      ],
      restartPolicy: "always",
    },
  },

  {
    id: "wordpress",
    name: "WordPress",
    icon: (
      <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
        <circle cx="32" cy="32" r="28" fill="#21759B" />
        <circle cx="32" cy="32" r="25" stroke="#FFFFFF" strokeWidth="1.5" />
        <path
          d="m13 23 11 29 8-22 8 22 11-29"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M23 16h-9M49 16h-9M26 16h12"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    description: "Popular content management system for websites and blogs",
    category: "CMS",
    image: "wordpress",
    tag: "latest",
    defaultPort: 80,
    popular: true,
    config: {
      ports: [{ hostPort: "8080", containerPort: "80" }],
      env: [
        { key: "WORDPRESS_DB_HOST", value: "mysql", required: true },
        { key: "WORDPRESS_DB_USER", value: "root", required: true },
        { key: "WORDPRESS_DB_PASSWORD", value: "root123", required: true },
        { key: "WORDPRESS_DB_NAME", value: "wordpress", required: true },
      ],
      restartPolicy: "always",
    },
  },

  {
    id: "nodejs",
    name: "Node.js",
    icon: (
      <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
        <path d="m32 5 25 14v26L32 59 7 45V19L32 5Z" fill="#539E43" />
        <path
          d="M32 5v54M7 19l50 26M57 19 7 45"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity=".35"
        />
        <path d="M22 25v17l10 6 10-6V25L32 19l-10 6Z" fill="#FFFFFF" />
        <path
          d="M32 24v19M26 28v11l6 4 6-4V28"
          stroke="#539E43"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
    description: "JavaScript runtime built on Chrome V8 engine",
    category: "Runtime",
    image: "node",
    tag: "18-alpine",
    defaultPort: 3000,
    config: {
      ports: [{ hostPort: "3000", containerPort: "3000" }],
      env: [{ key: "NODE_ENV", value: "production", required: false }],
      restartPolicy: "always",
    },
  },

  // {
  //   id: 'ubuntu',
  //   name: 'Ubuntu',
  //   icon: '🐧',
  //   description: 'Popular Linux distribution for development and testing',
  //   category: 'OS',
  //   image: 'ubuntu',
  //   tag: '22.04',
  //   defaultPort: null,
  //   config: {
  //     ports: [],
  //     env: [],
  //     restartPolicy: 'no',
  //     commands: ['sleep', 'infinity']
  //   }
  // },

  {
    id: "portainer",
    name: "Portainer",
    icon: (
      <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
        <path d="M32 4 57 18v28L32 60 7 46V18L32 4Z" fill="#13A5E8" />
        <path d="M32 12 50 22v20L32 52 14 42V22l18-10Z" fill="#FFFFFF" />
        <path d="M32 17 44 24v15l-12 7-12-7V24l12-7Z" fill="#13A5E8" />
        <path
          d="M32 23v17M24 27l8 5 8-5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    description: "Lightweight container management UI",
    category: "Management",
    image: "portainer/portainer-ce",
    tag: "latest",
    defaultPort: 9443,
    config: {
      ports: [{ hostPort: "9443", containerPort: "9443" }],
      env: [],
      restartPolicy: "always",
    },
  },
];

export default function DockerCatalog({ instanceId, onContainerCreated }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [deploying, setDeploying] = useState(null);
  const [showCustomPort, setShowCustomPort] = useState(null);
  const [customPort, setCustomPort] = useState("");

  const categories = [
    "all",
    "Web Server",
    "Database",
    "Cache",
    "CMS",
    "Runtime",
    "Management",
  ];

  const filteredImages = DOCKER_CATALOG.filter((image) => {
    const matchesSearch =
      image.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      image.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || image.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const deployContainer = async (image, customHostPort = null) => {
    setDeploying(image.id);

    try {
      const containerName = `${image.id}_${Date.now()}`;
      let ports = [...image.config.ports];

      // Use custom port if provided
      if (customHostPort && image.defaultPort) {
        ports = [
          { hostPort: customHostPort, containerPort: image.defaultPort },
        ];
      }

      // Handle environment variables - replace required placeholders
      const envVars = {};
      if (image.config.env && image.config.env.length > 0) {
        image.config.env.forEach((env) => {
          if (env.required && env.value === "{{ASK}}") {
            const userValue = prompt(`Enter value for ${env.key}:`, env.value);
            if (userValue) envVars[env.key] = userValue;
          } else {
            envVars[env.key] = env.value;
          }
        });
      }

      const payload = {
        containerName: containerName,
        imageName: image.image,
        imageTag: image.tag,
        ports: ports,
        env: envVars,
        restartPolicy: image.config.restartPolicy,
      };

      // Add commands for Ubuntu
      if (image.id === "ubuntu" && image.config.commands) {
        payload.commands = image.config.commands;
      }

      const response = await api.post(
        `/vps/instances/${instanceId}/docker/containers`,
        payload,
      );

      if (response.data?.success) {
        toast.success(`${image.name} container deployed successfully!`);
        onContainerCreated?.();
      }
    } catch (error) {
      console.error("Deploy failed:", error);
      toast.error(
        error.response?.data?.message || `Failed to deploy ${image.name}`,
      );
    } finally {
      setDeploying(null);
      setShowCustomPort(null);
      setCustomPort("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            One-Click Apps
          </h2>
          <p className="text-sm text-slate-500">
            Deploy popular applications with a single click
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search apps..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat === "all" ? "All Apps" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredImages.map((image) => (
          <div
            key={image.id}
            className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-3">
              <div className="text-3xl">{image.icon}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-slate-800">{image.name}</h3>
                  {image.popular && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mb-2">
                  {image.description}
                </p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs bg-slate-100 px-2 py-0.5 rounded font-mono">
                    {image.image}
                  </span>
                  <span className="text-xs text-slate-400">v{image.tag}</span>
                </div>

                <div className="flex gap-2">
                  {image.defaultPort && (
                    <button
                      onClick={() => deployContainer(image, null)}
                      disabled={deploying === image.id}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {deploying === image.id ? (
                        <Loader className="animate-spin" />
                      ) : (
                        <Anchor />
                      )}
                      Deploy
                    </button>
                  )}
                  {image.defaultPort && (
                    <button
                      onClick={() =>
                        setShowCustomPort(
                          showCustomPort === image.id ? null : image.id,
                        )
                      }
                      disabled={deploying === image.id}
                      className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm hover:bg-slate-50"
                    >
                      Custom Port
                    </button>
                  )}
                </div>

                {showCustomPort === image.id && (
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Port number"
                        value={customPort}
                        onChange={(e) => setCustomPort(e.target.value)}
                        className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded"
                      />
                      <button
                        onClick={() => {
                          if (customPort) {
                            deployContainer(image, customPort);
                          } else {
                            toast.error("Please enter a port number");
                          }
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm"
                      >
                        Deploy
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
