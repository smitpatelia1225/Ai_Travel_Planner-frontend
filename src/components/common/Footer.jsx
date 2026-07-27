export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 py-4 px-6 text-center text-xs text-gray-400">
            <p>&copy; {new Date().getFullYear()} AI Wayfarer Planner. Built with MERN Stack & OpenAI. All rights reserved.</p>
        </footer>
    );
}