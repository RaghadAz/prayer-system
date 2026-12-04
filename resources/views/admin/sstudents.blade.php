@extends('layouts.app')
@extends('layouts.navbar2')

@section('content')
    <div class="container mt-4" dir="rtl">

        <h2 class="mb-3 text-center" style="color: #8b2e52; font-weight: 700;">قائمة الطالبات</h2>

        @if (session('success'))
            <div class="alert alert-success text-center">
                {{ session('success') }}
            </div>
        @endif

        {{-- مربع البحث بين الأسماء --}}
        <div class="mb-3 mx-auto" style="max-width: 440px;">
            <input type="text" id="studentSearchInput" class="form-control text-center"
                placeholder="ابحثي عن اسم الطالبة..."
                style="border: 1.5px solid #f8bbd0; border-radius: 16px; padding: 10px 16px; background-color: #fff5f8; color: #8b2e52; font-weight: 600; box-shadow: 0 4px 12px rgba(244, 143, 177, 0.15);">
        </div>

        <table id="studentsTable" class="table table-bordered table-striped text-center align-middle">
            <thead class="table-dark">
                <tr>
                    <th>#</th>
                    <th>اسم الطالبة</th>
                    <th>النقاط</th>
                    <th>الأنسة التابعة لها</th>
                </tr>
            </thead>

            <tbody>
                @foreach ($students as $index => $student)
                    <tr>
                        <td>{{ $index + 1 }}</td>
                        <td>
                            <a href="{{ route('admin.showStudent', $student->id) }}" class="student-link">
                                {{ $student->user->name }}
                            </a>
                        </td>
                        <td>{{ $student->weeklyPoints ?? 0 }}</td>
                        <td>
                            {{ $student->teacher ? $student->teacher->user->name : '—' }}
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        <p id="noStudentsFound" class="text-center text-muted mt-3" style="display: none;">
            لا توجد طالبة مطابقة لاسم البحث.
        </p>

    </div>

    <script>
        document.getElementById('studentSearchInput')?.addEventListener('input', function() {
            const query = this.value.trim().toLowerCase();
            const rows = document.querySelectorAll('#studentsTable tbody tr');
            let visibleCount = 0;

            rows.forEach(row => {
                const studentName = row.children[1]?.textContent.trim().toLowerCase() || '';
                const isMatch = studentName.includes(query);

                row.style.display = isMatch ? '' : 'none';

                if (isMatch) {
                    visibleCount++;
                    row.children[0].textContent = visibleCount;
                }
            });

            const noResultsEl = document.getElementById('noStudentsFound');
            if (noResultsEl) {
                noResultsEl.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        });
    </script>
@endsection
