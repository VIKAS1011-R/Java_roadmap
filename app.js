// Java Learning Roadmap Application
class JavaRoadmapApp {
    constructor() {
        this.roadmapData = [
            {
                "phase": "Phase 1: Getting Started",
                "topics": [
                    {"id": 1, "name": "Start with JDK & IDE", "description": "Install Java Development Kit and an Integrated Development Environment"},
                    {"id": 2, "name": "Learn Java Fundamentals", "description": "Basic syntax, program structure, and core concepts"},
                    {"id": 3, "name": "Version Control (Git & GitHub)", "description": "Learn version control systems for code management"},
                    {"id": 4, "name": "Practice Code Daily", "description": "Establish a consistent coding practice routine"}
                ]
            },
            {
                "phase": "Phase 2: Core Java Basics",
                "topics": [
                    {"id": 5, "name": "Variables, Data Types, Operators", "description": "Primitive data types, variables declaration, and operators"},
                    {"id": 6, "name": "Control Flow & Switch, Loops", "description": "if-else, switch statements, for/while loops"},
                    {"id": 7, "name": "Arrays & Strings", "description": "Array manipulation and String handling"},
                    {"id": 8, "name": "Object-Oriented Programming", "description": "OOP principles and concepts"},
                    {"id": 9, "name": "Classes & Objects", "description": "Class definition, object creation, and methods"},
                    {"id": 10, "name": "Data Structures & Algorithms", "description": "Basic data structures and algorithmic thinking"},
                    {"id": 11, "name": "Inheritance & Polymorphism", "description": "Inheritance relationships and polymorphic behavior"},
                    {"id": 12, "name": "Encapsulation & Abstraction", "description": "Data hiding and abstract concepts"}
                ]
            },
            {
                "phase": "Phase 3: Advanced Core Java",
                "topics": [
                    {"id": 13, "name": "Core Java APIs", "description": "Essential Java libraries and APIs"},
                    {"id": 14, "name": "Collections Framework", "description": "Lists, Sets, Maps and collection utilities"},
                    {"id": 15, "name": "Exception Handling", "description": "Try-catch blocks, custom exceptions, and error handling"},
                    {"id": 16, "name": "I/O Streams", "description": "File I/O, streams, and data persistence"},
                    {"id": 17, "name": "Multithreading", "description": "Thread creation, synchronization, and concurrent programming"},
                    {"id": 18, "name": "Master Concurrency", "description": "Advanced concurrency concepts and patterns"},
                    {"id": 19, "name": "Threads & Synchronization", "description": "Thread safety and synchronization mechanisms"},
                    {"id": 20, "name": "Executors & Futures", "description": "Thread pools and asynchronous programming"}
                ]
            },
            {
                "phase": "Phase 4: Java 8+ Features",
                "topics": [
                    {"id": 21, "name": "Advanced Java", "description": "Advanced Java concepts and best practices"},
                    {"id": 22, "name": "Lambda & Streams (Java 8+)", "description": "Functional programming with lambdas and streams"},
                    {"id": 23, "name": "Modern JDK & IDEs", "description": "IntelliJ, Eclipse, VSCode, and modern Java features"},
                    {"id": 24, "name": "Keep Learning & Join Community", "description": "Continuous learning and community engagement"}
                ]
            },
            {
                "phase": "Phase 5: Database & Web Development",
                "topics": [
                    {"id": 25, "name": "JDBC & Database Connectivity", "description": "Database connections and SQL operations"},
                    {"id": 26, "name": "Web Development", "description": "Web application development concepts"},
                    {"id": 27, "name": "Servlets & JSP", "description": "Server-side Java web technologies"},
                    {"id": 28, "name": "Spring Framework & Boot", "description": "Spring ecosystem for enterprise applications"},
                    {"id": 29, "name": "REST APIs & Microservices", "description": "RESTful services and microservice architecture"},
                    {"id": 30, "name": "Security - JWT, OAuth", "description": "Web application security and authentication"}
                ]
            },
            {
                "phase": "Phase 6: Build Tools & Testing",
                "topics": [
                    {"id": 31, "name": "Maven", "description": "Maven build tool and dependency management"},
                    {"id": 32, "name": "Gradle", "description": "Gradle build automation"},
                    {"id": 33, "name": "Build Tools", "description": "General build and deployment tools"},
                    {"id": 34, "name": "Testing", "description": "Unit testing and test-driven development"},
                    {"id": 35, "name": "Mockito", "description": "Mocking framework for unit tests"},
                    {"id": 36, "name": "DevOps & Deployment", "description": "Deployment strategies and DevOps practices"}
                ]
            },
            {
                "phase": "Phase 7: Advanced Topics & Tools",
                "topics": [
                    {"id": 37, "name": "Docker", "description": "Containerization with Docker"},
                    {"id": 38, "name": "Kubernetes", "description": "Container orchestration and deployment"},
                    {"id": 39, "name": "CI/CD - Jenkins, GitHub Actions", "description": "Continuous integration and deployment pipelines"},
                    {"id": 40, "name": "Cloud Platforms - AWS, Azure, GCP", "description": "Cloud services and deployment"}
                ]
            }
        ];

        this.topicStatuses = new Map(); // In-memory storage for topic statuses
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.selectedTopicId = null;
        
        this.statusIcons = {
            'pending': '⏳',
            'learning': '📚',
            'onhold': '⏸️',
            'completed': '✅',
            'ignore': '❌'
        };

        this.init();
    }

    init() {
        this.initializeStatuses();
        this.renderRoadmap();
        this.bindEvents();
        this.updateStats();
        this.updateProgress();
    }

    initializeStatuses() {
        // Initialize all topics with 'pending' status
        this.roadmapData.forEach(phase => {
            phase.topics.forEach(topic => {
                this.topicStatuses.set(topic.id, 'pending');
            });
        });
    }

    bindEvents() {
        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.filterAndRenderTopics();
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.status;
                this.filterAndRenderTopics();
            });
        });

        // Modal events
        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeModal();
        });

        document.querySelector('.modal__backdrop').addEventListener('click', () => {
            this.closeModal();
        });

        // Status selection
        document.querySelectorAll('.status-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const status = e.currentTarget.dataset.status;
                this.updateTopicStatus(this.selectedTopicId, status);
                this.closeModal();
            });
        });

        // Reset progress
        document.getElementById('resetProgress').addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
                this.resetProgress();
            }
        });

        // Export progress
        document.getElementById('exportProgress').addEventListener('click', () => {
            this.exportProgress();
        });

        // Phase toggle
        document.addEventListener('click', (e) => {
            if (e.target.closest('.phase__header')) {
                const phase = e.target.closest('.phase');
                phase.classList.toggle('collapsed');
            }
        });

        // Topic card clicks
        document.addEventListener('click', (e) => {
            const topicCard = e.target.closest('.topic-card');
            if (topicCard) {
                const topicId = parseInt(topicCard.dataset.topicId);
                this.openStatusModal(topicId);
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    renderRoadmap() {
        const roadmapElement = document.getElementById('roadmap');
        roadmapElement.innerHTML = '';

        this.roadmapData.forEach((phase, index) => {
            const phaseElement = this.createPhaseElement(phase, index);
            roadmapElement.appendChild(phaseElement);
            
            // Now that the phase is in the DOM, render the topics
            this.renderTopicsForPhase(phase, index);
            this.updatePhaseProgress(phase, index);
        });
    }

    createPhaseElement(phase, index) {
        const phaseDiv = document.createElement('div');
        phaseDiv.className = 'phase';
        phaseDiv.innerHTML = `
            <div class="phase__header">
                <div>
                    <h2 class="phase__title">
                        ${phase.phase}
                        <span class="phase__toggle">▼</span>
                    </h2>
                    <div class="phase__progress" id="phase-progress-${index}"></div>
                </div>
            </div>
            <div class="phase__content">
                <div class="topics-grid" id="phase-topics-${index}"></div>
            </div>
        `;

        return phaseDiv;
    }

    renderTopicsForPhase(phase, phaseIndex) {
        const topicsGrid = document.getElementById(`phase-topics-${phaseIndex}`);
        if (!topicsGrid) {
            console.error(`Topics grid not found for phase ${phaseIndex}`);
            return;
        }
        
        topicsGrid.innerHTML = '';

        const filteredTopics = this.filterTopics(phase.topics);
        
        filteredTopics.forEach(topic => {
            const topicCard = this.createTopicCard(topic);
            topicsGrid.appendChild(topicCard);
        });

        // Hide phase if no topics match filter
        const phaseElement = topicsGrid.closest('.phase');
        if (filteredTopics.length === 0) {
            phaseElement.style.display = 'none';
        } else {
            phaseElement.style.display = 'block';
        }
    }

    createTopicCard(topic) {
        const status = this.topicStatuses.get(topic.id);
        const topicDiv = document.createElement('div');
        topicDiv.className = `topic-card topic-card--${status}`;
        topicDiv.dataset.topicId = topic.id;
        
        topicDiv.innerHTML = `
            <div class="topic-card__header">
                <h3 class="topic-card__title">${topic.name}</h3>
                <span class="topic-card__status">${this.statusIcons[status]}</span>
            </div>
            <p class="topic-card__description">${topic.description}</p>
        `;

        return topicDiv;
    }

    filterTopics(topics) {
        return topics.filter(topic => {
            const matchesSearch = this.searchTerm === '' || 
                topic.name.toLowerCase().includes(this.searchTerm) ||
                topic.description.toLowerCase().includes(this.searchTerm);
            
            const matchesFilter = this.currentFilter === 'all' || 
                this.topicStatuses.get(topic.id) === this.currentFilter;
            
            return matchesSearch && matchesFilter;
        });
    }

    filterAndRenderTopics() {
        this.roadmapData.forEach((phase, index) => {
            this.renderTopicsForPhase(phase, index);
        });
    }

    openStatusModal(topicId) {
        this.selectedTopicId = topicId;
        const topic = this.findTopicById(topicId);
        
        if (!topic) {
            console.error(`Topic with id ${topicId} not found`);
            return;
        }
        
        document.getElementById('modalTitle').textContent = topic.name;
        document.getElementById('modalDescription').textContent = topic.description;
        document.getElementById('statusModal').classList.remove('hidden');
    }

    closeModal() {
        document.getElementById('statusModal').classList.add('hidden');
        this.selectedTopicId = null;
    }

    updateTopicStatus(topicId, newStatus) {
        if (!topicId) {
            console.error('No topic ID provided for status update');
            return;
        }
        
        const oldStatus = this.topicStatuses.get(topicId);
        this.topicStatuses.set(topicId, newStatus);
        
        this.filterAndRenderTopics();
        this.updateStats();
        this.updateProgress();
        this.updateAllPhaseProgress();
        
        this.checkMilestones(oldStatus, newStatus);
    }

    findTopicById(topicId) {
        for (const phase of this.roadmapData) {
            const topic = phase.topics.find(t => t.id === topicId);
            if (topic) return topic;
        }
        return null;
    }

    updateStats() {
        const stats = this.calculateStats();
        
        document.getElementById('completedCount').textContent = stats.completed;
        document.getElementById('learningCount').textContent = stats.learning;
        document.getElementById('totalCount').textContent = stats.total;
    }

    calculateStats() {
        const stats = {
            pending: 0,
            learning: 0,
            onhold: 0,
            completed: 0,
            ignore: 0,
            total: this.topicStatuses.size
        };

        for (const status of this.topicStatuses.values()) {
            stats[status]++;
        }

        return stats;
    }

    updateProgress() {
        const stats = this.calculateStats();
        const completedPercentage = Math.round((stats.completed / stats.total) * 100);
        
        document.getElementById('progressPercentage').textContent = `${completedPercentage}%`;
        
        // Update progress circle
        const circumference = 219.8; // 2 * Math.PI * 35
        const offset = circumference - (completedPercentage / 100) * circumference;
        const progressCircle = document.getElementById('overallProgress');
        if (progressCircle) {
            progressCircle.style.strokeDashoffset = offset;
        }
    }

    updatePhaseProgress(phase, phaseIndex) {
        const phaseStats = { completed: 0, total: 0 };
        
        phase.topics.forEach(topic => {
            phaseStats.total++;
            if (this.topicStatuses.get(topic.id) === 'completed') {
                phaseStats.completed++;
            }
        });

        const percentage = Math.round((phaseStats.completed / phaseStats.total) * 100);
        const progressElement = document.getElementById(`phase-progress-${phaseIndex}`);
        if (progressElement) {
            progressElement.textContent = `${phaseStats.completed}/${phaseStats.total} completed (${percentage}%)`;
        }
    }

    updateAllPhaseProgress() {
        this.roadmapData.forEach((phase, index) => {
            this.updatePhaseProgress(phase, index);
        });
    }

    checkMilestones(oldStatus, newStatus) {
        if (newStatus === 'completed' && oldStatus !== 'completed') {
            const stats = this.calculateStats();
            
            // Check for milestone achievements
            const milestones = [
                { count: 1, message: "Great start! You've completed your first topic!" },
                { count: 5, message: "Awesome! You've completed 5 topics!" },
                { count: 10, message: "Fantastic! You've completed 10 topics!" },
                { count: 20, message: "Incredible! You've completed 20 topics!" },
                { count: 30, message: "Outstanding! You've completed 30 topics!" },
                { count: 40, message: "Congratulations! You've completed the entire Java roadmap!" }
            ];

            const milestone = milestones.find(m => m.count === stats.completed);
            if (milestone) {
                this.showSuccessAnimation(milestone.message);
            }
        }
    }

    showSuccessAnimation(message) {
        const successMessage = document.getElementById('successMessage');
        const successAnimation = document.getElementById('successAnimation');
        
        if (successMessage && successAnimation) {
            successMessage.textContent = message;
            successAnimation.classList.remove('hidden');
            
            setTimeout(() => {
                successAnimation.classList.add('hidden');
            }, 3000);
        }
    }

    resetProgress() {
        this.initializeStatuses();
        this.renderRoadmap();
        this.updateStats();
        this.updateProgress();
        this.updateAllPhaseProgress();
    }

    exportProgress() {
        const progressData = {
            timestamp: new Date().toISOString(),
            roadmapVersion: "1.0",
            topicStatuses: Array.from(this.topicStatuses.entries()).map(([id, status]) => ({
                topicId: id,
                status: status,
                topicName: this.findTopicById(id)?.name
            })),
            statistics: this.calculateStats()
        };

        const blob = new Blob([JSON.stringify(progressData, null, 2)], { 
            type: 'application/json' 
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `java-roadmap-progress-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new JavaRoadmapApp();
});