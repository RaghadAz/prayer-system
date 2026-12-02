@extends('layouts.app')

@section('content')
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">

    <div class="container mt-4">

        <h2 class="dashboard-title text-center">لوحة التحكم </h2>

        <div class="row">

            <div class="col-md-4">
                <div class="dashboard-card">
                    <h4> عدد الطالبات</h4>
                    <h2>{{ $studentsCount }}</h2>
                </div>
            </div>

            <div class="col-md-4">
                <div class="dashboard-card">
                    <h4>⭐ نقاط اليوم</h4>
                    <h2>{{ $todayPoints }}</h2>
                </div>
            </div>

            {{-- <div class="col-md-4">
                <div class="dashboard-card">
                    <h4>📅 نقاط الأسبوع</h4>
                    <h2>{{ $weeklyPoints }}</h2>
                </div>
            </div> --}}

        </div>

        <div class="dashboard-box">
            <h5>🏆 أفضل 3 طالبات للأسبوع الحالي</h5>
            <div class="card-body">
                @forelse($topStudentsWeekly as $index => $student)
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span><strong>#{{ $index + 1 }}</strong> {{ $student->user->name ?? 'طالبة' }}</span>
                        <span class="badge rounded-pill px-3 py-2 text-white"
                            style="background-color: #e83e8c;">{{ $student->weekly_points }} نقطة</span>
                    </div>
                @empty
                    <p class="text-muted mb-0">لا توجد نقاط مسجلة هذا الأسبوع حتى الآن.</p>
                @endforelse
            </div>
        </div>

        <div class="dashboard-box">
            <h5>🌟 أفضل 3 طالبات لشهر {{ $monthName }} </h5>
            <ul class="list-group mb-4">
                @forelse($topStudents as $index => $record)
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        <span>
                            <strong>#{{ $index + 1 }}</strong>
                            {{ optional($record->user)->name ?? 'طالبة' }}
                        </span>
                        <span class="badge rounded-pill px-3 py-2 text-white" style="background-color: #e83e8c;">
                            {{ $record->total_points ?? 0 }} نقطة
                        </span>
                    </li>
                @empty
                    <li class="list-group-item text-center text-muted py-3">
                        لا توجد نقاط مسجلة حتى الآن.
                    </li>
                @endforelse
            </ul>
        </div>

        {{-- <a href="https://github.com/RaghadAz/prayer-system/releases/download/v1.0.0/kh.apk" download
            class="btn-students text-white">
            تحميل التطبيق للأندرويد
        </a> --}}

        <a href="{{ route('teacher.students') }}" class="btn-students text-white">عرض الطالبات</a>

        <form action="{{ route('logout') }}" method="POST">
            @csrf
            <button class="logout-btn w-100 text-white">تسجيل خروج</button>
        </form>


    </div>
@endsection

<script>
    (function() {
        var ua = navigator.userAgent || '';
        var isAndroid = /Android/i.test(ua);
        var isWebView = ua.includes('wv') ||
            ua.includes('PrayerSystemApp') ||
            (isAndroid && (!window.chrome || Object.keys(window.chrome).length === 0));

        if (isWebView) {
            var box = document.getElementById('appDownloadBox');
            if (box) box.remove();
        }
    })();
</script>
