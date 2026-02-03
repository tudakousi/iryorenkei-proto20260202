// 共通: ロールに応じたサイドメニュー（グループ表示）とヘッダー表示
(function() {
  var role = localStorage.getItem('role') || '1';
  var roleName = localStorage.getItem('roleName') || 'システム管理者';

  function g(name, list) {
    return { group: name, items: list };
  }
  function it(label, href) {
    return { label: label, href: href };
  }

  var menus = {
    '1': [
      g('', [ it('メニュー', 'menu_admin.html') ]),
      g('よく使う', [ it('利用者名簿', 'user_directory.html'), it('進捗状況', 'progress_status.html'), it('算定表編集', 'billing_sheet_edit.html') ]),
      g('業務・記録', [ it('アンケート入力', 'questionnaire_input.html'), it('同意書', 'consent_view.html'), it('バイタルチェック一覧', 'vital_check_list.html'), it('看護記録', 'nursing_record_input.html'), it('24時間連絡記録', 'nursing_record_24h.html'), it('報告書作成', 'report_edit.html'), it('報告書閲覧', 'report_view.html') ]),
      g('スケジュール・指示書', [ it('医師スケジュール', 'doctor_schedule.html'), it('面談日登録', 'meeting_date_register.html'), it('訪問日調整', 'visit_date_adjust.html'), it('指示書期間', 'instruction_period_register.html'), it('指示書更新対象', 'instruction_update_list.html'), it('指示書編集', 'instruction_edit.html'), it('面談記録', 'meeting_record_input.html'), it('議事録', 'meeting_minutes_edit.html') ]),
      g('算定・請求', [ it('算定表確認', 'billing_sheet_confirm.html'), it('月次確定', 'monthly_close.html'), it('請求書', 'invoice_create.html'), it('事業所ダッシュボード', 'dashboard_office.html') ]),
      g('マスタ', [ it('事業所一覧', 'office_list.html'), it('利用者一覧', 'user_list.html'), it('医師一覧', 'doctor_list.html'), it('訪問看護ステーション一覧', 'station_list.html'), it('看護師一覧', 'nurse_list.html'), it('入力者一覧', 'input_user_list.html'), it('代理店一覧', 'agency_list.html'), it('病院一覧', 'hospital_list.html') ])
    ],
    '2': [
      g('', [ it('メニュー', 'menu_office.html'), it('ダッシュボード', 'dashboard_office.html') ]),
      g('今日の業務', [ it('利用者名簿', 'user_directory.html'), it('進捗状況', 'progress_status.html'), it('報告書閲覧', 'report_view.html') ]),
      g('スケジュール・指示書', [ it('医師スケジュール', 'doctor_schedule.html'), it('面談日登録', 'meeting_date_register.html'), it('訪問日調整', 'visit_date_adjust.html'), it('指示書更新対象', 'instruction_update_list.html'), it('指示書閲覧', 'instruction_edit.html') ]),
      g('初回・登録', [ it('アンケート入力', 'questionnaire_input.html'), it('同意書', 'consent_view.html'), it('バイタルチェック一覧', 'vital_check_list.html'), it('24時間連絡記録', 'nursing_record_24h.html') ]),
      g('月末・請求', [ it('算定表確認', 'billing_sheet_confirm.html'), it('月次確定', 'monthly_close.html'), it('請求書', 'invoice_create.html') ]),
      g('マスタ', [ it('利用者一覧', 'user_list.html'), it('入力者一覧', 'input_user_list.html'), it('医師一覧', 'doctor_list.html'), it('訪問看護ステーション一覧', 'station_list.html'), it('看護師一覧', 'nurse_list.html'), it('代理店一覧', 'agency_list.html') ])
    ],
    '3': [
      g('', [ it('メニュー', 'menu_doctor.html') ]),
      g('担当利用者', [ it('利用者名簿', 'user_directory.html'), it('進捗状況', 'progress_status.html'), it('報告書閲覧', 'report_view.html'), it('看護記録閲覧', 'nursing_record_input.html'), it('24時間連絡記録', 'nursing_record_24h.html') ]),
      g('スケジュール・指示書', [ it('医師スケジュール', 'doctor_schedule.html'), it('面談日', 'meeting_date_register.html'), it('訪問日', 'visit_date_adjust.html'), it('指示書更新対象', 'instruction_update_list.html'), it('指示書編集', 'instruction_edit.html'), it('面談記録', 'meeting_record_input.html'), it('議事録', 'meeting_minutes_edit.html') ]),
      g('月末・請求', [ it('月次確定', 'monthly_close.html'), it('請求書', 'invoice_create.html') ])
    ],
    '4': [
      g('', [ it('メニュー', 'menu_nurse.html') ]),
      g('今日の記録', [ it('利用者名簿', 'user_directory.html'), it('バイタルチェック一覧', 'vital_check_list.html'), it('看護記録', 'nursing_record_input.html'), it('算定表編集', 'billing_sheet_edit.html'), it('24時間連絡記録', 'nursing_record_24h.html') ]),
      g('報告・面談', [ it('報告書作成', 'report_edit.html'), it('報告書閲覧', 'report_view.html'), it('面談記録', 'meeting_record_input.html'), it('議事録', 'meeting_minutes_edit.html') ]),
      g('スケジュール・指示書', [ it('進捗状況', 'progress_status.html'), it('医師スケジュール', 'doctor_schedule.html'), it('面談日', 'meeting_date_register.html'), it('訪問日調整', 'visit_date_adjust.html'), it('指示書更新対象', 'instruction_update_list.html'), it('指示書閲覧', 'instruction_edit.html') ]),
      g('月末・請求', [ it('算定表確認', 'billing_sheet_confirm.html'), it('月次確定', 'monthly_close.html'), it('請求書', 'invoice_create.html') ]),
      g('マスタ', [ it('利用者一覧', 'user_list.html'), it('入力者一覧', 'input_user_list.html'), it('医師一覧', 'doctor_list.html'), it('訪問看護ステーション一覧', 'station_list.html'), it('看護師一覧', 'nurse_list.html') ])
    ]
  };

  var menuUrls = { '1': 'menu_admin.html', '2': 'menu_office.html', '3': 'menu_doctor.html', '4': 'menu_nurse.html' };
  var dashboardUrls = { '2': 'dashboard_office.html' };

  var iconMap = {
    'メニュー': 'bi-list-ul', '利用者名簿': 'bi-people-fill', 'アンケート': 'bi-clipboard2-pulse', '同意書': 'bi-file-earmark-text',
    '進捗': 'bi-graph-up', '医師スケジュール': 'bi-calendar-week', '面談日': 'bi-calendar-event', '面談日登録': 'bi-calendar-event',
    '訪問日': 'bi-calendar-day', '訪問日調整': 'bi-calendar-day', '指示書期間': 'bi-calendar-range', '指示書更新': 'bi-arrow-repeat',
    '指示書編集': 'bi-file-medical', '指示書閲覧': 'bi-file-earmark-medical', '面談記録': 'bi-journal-text', '議事録': 'bi-journal-richtext',
    '看護記録': 'bi-clipboard-pulse', '看護記録閲覧': 'bi-clipboard-pulse', '報告書作成': 'bi-file-plus', '報告書閲覧': 'bi-file-text',
    '算定表編集': 'bi-calculator', '算定表確認': 'bi-table', '算定表': 'bi-table', '月次確定': 'bi-lock-fill', '請求書': 'bi-receipt',
    'ダッシュボード': 'bi-grid-1x2', '事業所ダッシュボード': 'bi-grid-1x2', '医師一覧': 'bi-person-badge', '代理店一覧': 'bi-shop',
    '事業所一覧': 'bi-building', '利用者一覧': 'bi-people', '入力者一覧': 'bi-person-gear', '訪問看護ステーション一覧': 'bi-house-heart',
    '看護師一覧': 'bi-person-vcard', '病院一覧': 'bi-hospital',
    'バイタルチェック一覧': 'bi-activity',
    '24時間連絡記録': 'bi-journal-text'
  };
  function getIcon(label) {
    for (var k in iconMap) if (label.indexOf(k) === 0) return iconMap[k];
    return 'bi-circle';
  }

  window.renderCommonLayout = function(title, contentFn) {
    var currentPath = (location.pathname.split('/').pop() || location.href.split('/').pop() || '').split('?')[0];
    var html = [];
    var list = menus[role] || menus['1'];
    list.forEach(function(block) {
      if (block.group && block.group.length > 0) {
        html.push('<div class="list-group-item list-group-item-light py-1 px-2 small text-muted">' + block.group + '</div>');
      }
      block.items.forEach(function(m) {
        var active = m.href === currentPath ? ' active' : '';
        var icon = getIcon(m.label);
        html.push('<a class="list-group-item list-group-item-action d-flex align-items-center' + active + '" href="' + m.href + '"><i class="bi ' + icon + ' me-2 opacity-75"></i>' + m.label + '</a>');
      });
    });
    document.getElementById('navbarRole').textContent = roleName;
    document.getElementById('sidebarMenu').innerHTML = html.join('');
    var menuLink = document.getElementById('menuLink');
    if (menuLink) {
      menuLink.href = menuUrls[role] || 'menu_admin.html';
    }
    if (contentFn) contentFn();
  };
})();
