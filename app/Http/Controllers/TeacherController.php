<?php

namespace App\Http\Controllers;

use App\Models\DailyProgramAnswer;
use App\Models\PrayerRecord;
use App\Models\StudentProfile;
use App\Models\User;
use Illuminate\Http\Request;
use App\Models\TeacherProfile;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class TeacherController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'username' => 'required|string|max:255|unique:users,username',
        ]);
        $password = 'teacher123';
        $user = User::create([
            'name' => $request->name,
            'username' => $request->username,
            'email' => null,
            'role' => 'teacher',
            'password' => Hash::make($password),
        ]);

        TeacherProfile::create([
            'user_id' => $user->id,
        ]);

        return response()->json([
            'message' => 'Teacher created successfully',
            'username' => $user->username,
            'password' => $password,

        ]);
    }
    public function teacherStudentsResults($teacher_id)
    {
        $students = \App\Models\StudentProfile::where('teacher_id', $teacher_id)
            ->with('user')
            ->get();

        if ($students->isEmpty()) {
            return response()->json([
                'message' => 'No students found for this teacher',
                'data' => []
            ]);
        }

        $records = PrayerRecord::where('teacher_id', $teacher_id)->get();

        $ranking = $records
            ->groupBy('student_id')
            ->map(fn($r) => $r->sum('points'))
            ->sortDesc();

        $studentsData = $students->map(function ($student) use ($ranking) {
            $totalPoints = $ranking[$student->id] ?? 0;

            return [
                'student_id'   => $student->id,
                'student_name' => $student->user->name ?? 'Unknown',
                'total_points' => $totalPoints,
            ];
        });

        $studentsData = $studentsData->sortByDesc('total_points')->values();

        return response()->json([
            'message' => 'Teacher students prayer results',
            'teacher_id' => $teacher_id,
            'students' => $studentsData
        ]);
    }
    public function teacherWeeklyPerformance($teacher_id)
    {
        $weekStart = now()->subDays(6)->toDateString();
        $today = now()->toDateString();

        $students = \App\Models\StudentProfile::where('teacher_id', $teacher_id)
            ->with('user')
            ->get();

        if ($students->isEmpty()) {
            return response()->json([
                'message' => 'No students found for this teacher',
                'data' => []
            ]);
        }

        $weeklyRecords = PrayerRecord::where('teacher_id', $teacher_id)
            ->whereBetween('date', [$weekStart, $today])
            ->get();

        $weeklyRanking = $weeklyRecords
            ->groupBy('student_id')
            ->map(fn($r) => [
                'weekly_points' => $r->sum('points'),
                'weekly_prayers' => $r->count(),
            ])
            ->sortByDesc('weekly_points');

        $studentsData = $students->map(function ($student) use ($weeklyRanking) {

            $weeklyData = $weeklyRanking[$student->id] ?? [
                'weekly_points' => 0,
                'weekly_prayers' => 0,
            ];

            return [
                'student_id'     => $student->id,
                'student_name'   => $student->user->name ?? 'Unknown',
                'weekly_points'  => $weeklyData['weekly_points'],
                'weekly_prayers' => $weeklyData['weekly_prayers'],
            ];
        });

        $studentsData = $studentsData->sortByDesc('weekly_points')->values();

        return response()->json([
            'message' => 'Teacher weekly performance for students',
            'teacher_id' => $teacher_id,
            'week_range' => [
                'from' => $weekStart,
                'to'   => $today,
            ],
            'students' => $studentsData
        ]);
    }

    public function dashboard()
    {
        $teacher = Auth::user()->teacherProfile;

        $studentsIds = $teacher->students()->pluck('id');

        $todayPoints = DailyProgramAnswer::whereIn('student_id', $studentsIds)
            ->whereDate('date', now())
            ->sum('points');

        // $weekStart = now()->subDays(7)->toDateString();;
        // $weekEnd   = now()->toDateString();
        $date = request()->input('week_date')
            ? Carbon::parse(request()->input('week_date'))
            : Carbon::now();

        $weekStart = $date->copy()->startOfWeek(Carbon::SATURDAY);
        $weekEnd   = $date->copy()->endOfWeek(Carbon::SATURDAY);

        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        $monthName = Carbon::now()->translatedFormat('F');
        $monthNumber = Carbon::now()->format('m');

        $weeklyPoints = DailyProgramAnswer::whereIn('student_id', $studentsIds)
            ->whereDate('date', '>=', $weekStart)
            ->whereDate('date', '<=', $weekEnd)
            ->sum('points');

        $monthlyPoints = DailyProgramAnswer::whereIn('student_id', $studentsIds)
            ->whereMonth('date', Carbon::now()->startOfMonth())
            ->sum('points');

        $recentRecords = DailyProgramAnswer::whereIn('student_id', $studentsIds)
            ->latest()
            ->take(5)
            ->get();

        $students = $teacher->students()
            ->with('user')
            ->withSum('prayerRecords as total_points', 'points')
            ->get();

        $topStudents = $teacher->students()
            ->with('user')
            ->withSum(['prayerRecords as total_points' => function ($query) use ($startOfMonth, $endOfMonth) {
                $query->whereBetween('date', [$startOfMonth, $endOfMonth]);
            }], 'points')->get()
            ->map(function ($student) {
                $student->total_points = $student->total_points ?? 0;
                return $student;
            })
            ->filter(function ($student) {
                return $student->total_points > 0;
            })
            ->sortByDesc('total_points')
            ->values()
            ->take(3);



        $topStudentsWeekly = $teacher->students()
            ->with('user')
            ->withSum(['prayerRecords as weekly_points' => function ($query) use ($weekStart, $weekEnd) {
                $query->whereBetween('date', [$weekStart, $weekEnd]);
            }], 'points')->get()
            ->map(function ($student) {
                $student->weekly_points = $student->weekly_points ?? 0;
                return $student;
            })
            ->filter(function ($student) {
                return $student->weekly_points > 0;
            })
            ->sortByDesc('weekly_points')
            ->values()
            ->take(3);



        return view('teacher.dashboard', [
            'studentsCount' => $students->count(),
            'todayPoints'   => $todayPoints,
            'weeklyPoints'  => $weeklyPoints,
            'monthlyPoints' => $monthlyPoints,
            'topStudents'   => $topStudents,
            'topStudentsWeekly' => $topStudentsWeekly,
            'recentRecords' => $recentRecords,
            'monthName'         => Carbon::now()->translatedFormat('F'),
            'monthNumber'       => Carbon::now()->format('m'),
        ]);
    }



    public function students()
    {
        $teacher = Auth::user()->teacherProfile;

        if (!$teacher) {
            return redirect('/login');
        }
        $weekStart = now()->subDays(7)->toDateString();
        $weekEnd   = now()->toDateString();
        $students = $teacher->students()
            ->with('user')
            ->withSum(['prayerRecords as weekPoints' => function ($query) use ($weekStart, $weekEnd) {
                $query->whereBetween('date', [$weekStart, $weekEnd]);
            }], 'points')
            ->get()
            ->map(function ($student) {
                $student->weekPoints = $student->weekPoints ?? 0;
                return $student;
            })
            ->sortByDesc('weekPoints')
            ->values();

        return view('teacher.students', compact('students'));
    }
    // public function topThree()
    // {
    //     $teacher = Auth::user()->teacherProfile;

    //     $topThree = $teacher->students()
    //         ->with('user')
    //         ->withSum('prayerRecords as total_points', 'points')
    //         ->orderByDesc('total_points')
    //         ->take(3)
    //         ->get();

    //     return view('teacher.top-three', compact('topThree'));
    // }

    public function showStudent($id)
    {
        $questionNames = [];
        $student = StudentProfile::with('user')->findOrFail($id);
        $teacherId = $student->teacher_id;
        if ($teacherId == 1) {

            $questionNames = [
                'm1'  => 'صلاة الفجر',
                'm2'  => 'صلاة الظهر',
                'm3'  => 'صلاة العصر',
                'm4'  => 'صلاة المغرب',
                'm5'  => 'صلاة العشاء',
                'm6'  => 'سنة الفجر',
                'm7'  => 'سنة الظهر القبلية',
                'm8'  => 'سنة الظهر البعدية',
                'm9'  => 'سنة العصر',
                'm10' => 'سنة المغرب',
                'm11' => 'سنة العشاء',
                'm12' => 'حفظ القرآن الكريم',
                'm13' => 'بر الوالدين',
                'm14' => 'ساعات الدراسة',
                'm15' => 'عمل منزلي',
                'm16' => 'وقت النوم',
                'm17' => 'تم ارسال رسالة لطيفة',
            ];
        } elseif ($teacherId == 2) {
            $questionNames = [
                't1'  => 'صلاة الفجر',
                't2'  => 'صلاة الظهر',
                't3'  => 'صلاة العصر',
                't4'  => 'صلاة المغرب',
                't5'  => 'صلاة العشاء',
                't6'  => 'سنة الفجر',
                't7'  => 'سنة الظهر القبلية',
                't8'  => 'سنة الظهر البعدية',
                't9'  => 'سنة العصر',
                't10' => 'سنة المغرب',
                't11' => 'سنة العشاء',
                't12' => 'الضحى',
                't13' => 'الأوابين',
                't14' => 'قيام الليل',
                't15' => 'الوتر',
                't16' => 'تهجد',
                't17' => 'تلاوة القرآن',
                't18' => 'حفظ القرآن',
                't19' => 'بر الوالدين',
                't20' => 'الورد الصباحي',
                't21' => 'الورد المسائي',
                't22' => 'ساعات الدراسة',
                't23' => 'قراءة للجامعيات',
                't24' => 'عمل منزلي',
                't25' => 'سورة الملك',
                't26' => 'سورة الواقعة',
            ];
        } elseif ($teacherId == 4) {
            $questionNames = [
                // 't1'  => 'صلاة الفجر',
                // 't2'  => 'صلاة الظهر',
                // 't3'  => 'صلاة العصر',
                // 't4'  => 'صلاة المغرب',
                // 't5'  => 'صلاة العشاء',
                // 't6'  => 'سنة الفجر',
                // 't7'  => 'سنة الظهر القبلية',
                // 't8'  => 'سنة الظهر البعدية',
                // 't9'  => 'سنة العصر',
                // 't10' => 'سنة المغرب',
                // 't11' => 'سنة العشاء',
                // 't12' => 'الضحى',
                // 't13' => 'الأوابين',
                // 't14' => 'قيام الليل',
                // 't15' => 'الوتر',
                // 't16' => 'تهجد',
                // 't17' => 'تلاوة القرآن',
                // 't18' => 'حفظ القرآن',
                // 't19' => 'بر الوالدين',
                // 't20' => 'الورد الصباحي',
                // 't21' => 'الورد المسائي',
                // 't22' => 'عمل منزلي',
                // 't23' => 'سورة الملك',
                // 't24' => 'سورة يس',
                't1'  => 'صلاة الفجر',
                't2'  => 'صلاة الظهر',
                't3'  => 'صلاة العصر',
                't4'  => 'صلاة المغرب',
                't5'  => 'صلاة العشاء',
                't6'  => 'سنن',
                't7'  => 'الضحى',
                't8'  => 'الأوابين',
                't9'  => 'قيام الليل',
                't10' => 'الوتر',
                't11' => 'تهجد',
                't12' => 'تلاوة القرآن',
                't13' => 'حفظ القرآن',
                't14' => 'بر الوالدين',
                't15' => 'استغفار',
                't16' => 'صيام'
            ];
        }


        $daily = DailyProgramAnswer::where('student_id', $id)
            ->where('date', now()->toDateString())
            ->get();

        $weekly = DailyProgramAnswer::where('student_id', $id)
            ->whereBetween('date', [now()->startOfWeek(), now()->endOfWeek()])
            ->get();

        $weeklySummary = $this->buildFullSummary($weekly);
        $sortedSummary = collect($weeklySummary)->sortBy(function ($value) use ($questionNames) {
            $keys = array_keys($questionNames);
            $pos = array_search($value['question_id'], $keys);
            return $pos !== false ? $pos : 999;
        })->values();
        $weeklyTotals = [
            'total_records' => $weekly->count(),
            'total_points'  => $weekly->sum('points'),
        ];
        return view('teacher.students.show', compact(
            'student',
            'daily',
            'weekly',
            'weeklySummary',
            'sortedSummary',
            'weeklyTotals',
            'questionNames'
        ));
    }


    private function buildFullSummary($records)
    {
        $summary = [];

        foreach ($records as $rec) {
            $qid = $rec->question_id;
            $key = $qid . '_' . trim($rec->answer_text);

            if (!isset($summary[$key])) {
                $summary[$key] = [
                    'question_id' => $qid,
                    'answer_text' => $rec->answer_text,
                    'points'      => $rec->points,
                    'count'       => 1,
                ];
            } else {
                $summary[$key]['count']++;
                $summary[$key]['points'] += $rec->points;
            }
        }

        return array_values($summary);
    }
}
