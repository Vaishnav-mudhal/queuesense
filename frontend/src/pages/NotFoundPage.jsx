function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center px-4 py-16 text-center">
      <div>
        <h1 className="text-4xl font-semibold text-slate-900">Page not found</h1>
        <p className="mt-3 text-slate-600">The requested resource could not be located.</p>
      </div>
    </div>
  );
}

export default NotFoundPage;
