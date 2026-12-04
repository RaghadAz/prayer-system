<div class="dashboard-box">
    <h3 class="text-center mb-4">🏆 أفضل 3 طالبات هذا الأسبوع</h3>
    <div class="row justify-content-center">
        @forelse($topThree as $index => $record)
            <div class="d-flex justify-content-between align-items-center mb-2">

                <span>
                    <strong>#{{ $index + 1 }}</strong>
                    {{ optional($record->user)->name ?? 'طالبة' }}
                </span>
                <span class="badge rounded-pill px-3 py-2 text-white" style="background-color: #e83e8c;">
                    {{ $record->weekly_points ?? 0 }} نقطة
                </span>
            </div>

        @empty
            <p class="text-muted mb-0">لا توجد نقاط مسجلة هذا الأسبوع حتى الآن.</p>
        @endforelse
    </div>
</div>
