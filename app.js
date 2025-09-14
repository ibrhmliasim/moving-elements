/* -------------------------------------------------------------------------------
 *
 * 演習課題　実装例
 *
 * @author:
 * @version: 1.0
 *
 ---------------------------------------------------------------------------------*/

    $(function() {
        let currentTargetSide = null;
        // - - - - - - ヘルパー関数 - - - - - - -
        function updateButtons() {
            const hasLeftChecked = $('#left-select-area input[type="checkbox"]:checked').length > 0;
            const hasRightChecked = $('#right-select-area input[type="checkbox"]:checked').length > 0;

            $('[data-move-btn="#left-select-area"]').prop('disabled', !hasLeftChecked);
            $('[data-move-btn="#right-select-area"]').prop('disabled', !hasRightChecked);

            $('[data-delete-btn="#left-select-area"]').prop('disabled', !hasLeftChecked);
            $('[data-delete-btn="#right-select-area"]').prop('disabled', !hasRightChecked);
        }

        function moveLists (fromSelector, toSelector) {
            $(`${fromSelector} input[type="checkbox"]:checked`).each(function () {
                const li = $(this).closest('li'); //チェックボックスを含む<li>を見つける
                $(this).prop('checked', false); // チェックを外す(checkbox -> false)
                li.removeClass('select-li'); //リスト列の背景色を変更すると、色もリセットされます。
                $(toSelector).append(li); // <li>を別の列に移動
            });
            updateButtons();
        }

        // チェックボックスの状態応じて背景色とボタンの状態を更新
        $('body').on('change', 'input[type="checkbox"]', function () {
            const li = $(this).closest('li');
            if ($(this).is(':checked')) {  // クラスの追加と削除にはapp.cssを使用します
                li.addClass('select-li');
            } else {
                li.removeClass('select-li');
            }
            updateButtons();
        });

        // li を右にまたは左に移動してボタンの状態を更新する // - - - -  新しい - - - -
        $(document).on('click', '[data-move-btn]', function () {
            const from = $(this).attr('data-move-btn');
            const to = (from === '#left-select-area') //if "FROM" is left area then "TO" is right area
                            ? '#right-select-area'
                            : '#left-select-area';

            moveLists(from, to);
        });


        // 左側と右側のliを削除 // - - - -  新しい - - - -
        $(document).on('click', '[data-delete-btn]', function(){
            const areaId = $(this).attr('data-delete-btn'); //.attrの代わりに.dataを使用できる .data('delete-btn')

            $(`${areaId} input[type="checkbox"]:checked`).closest('li').remove();

            updateButtons();
        });

        //　- - - - - - モーダル関数 - - - - - - -
        const addListModal = new bootstrap.Modal($('#addListModal'));

        //リストの名前を書き始めるとアラートを非表示にする
        $('#listNameInput').on('input', function () {
            if ($(this).val().trim()) {
                $('#inputError').addClass('d-none');
            }
        });

        //「リスト追加」ボタンがクリックされたとき // - - - -  新しい - - - -
        $(document).on('click', '[data-add-btn]', function(){
            currentTargetSide = $(this).data('target');
            const modalSelector = $(this).attr('data-add-btn'); //.attrの代わりに.dataを使用できる

            $(modalSelector).modal('show');
        });

        //「この名前でリストを作成する」ボタンがクリックされたとき
        $('#createListBtn').on('click', function () {
            const name = $('#listNameInput').val().trim();
            const target = currentTargetSide; // let currentTargetSide = null

            if (!name) {
                $('#inputError').removeClass('d-none');
                return;
            }

            const newItem = `<li><label><input type="checkbox" class="form-check-input me-1"> ${name}</label></li>`;

            if (target === 'left') {
              $('#left-select-area').append(newItem);
            } else {
              $('#right-select-area').append(newItem);
            }
            updateButtons();
            addListModal.hide();
        });

        //モーダルが閉じられた際に、エラーメッセージを非表示にし、入力をクリア
        $('#addListModal').on('hidden.bs.modal', function(){
            $('#inputError').addClass('d-none');
            $('#listNameInput').val('');
        });
    });