$(function() {

    const pytania = [
        {
            tresc: "W którym roku rozpoczęła się II wojna światowa?",
            odpowiedzi: ["1939", "1945", "1914"],
            poprawna: 0
        },
        {
            tresc: "Które państwo zostało napadnięte przez Niemcy 1 września 1939 roku?",
            odpowiedzi: ["Francja", "Polska", "ZSRR"],
            poprawna: 1
        },
        {
            tresc: "Kto był przywódcą III Rzeszy Niemieckiej?",
            odpowiedzi: ["Benito Mussolini", "Adolf Hitler", "Józef Stalin"],
            poprawna: 1
        },
        {
            tresc: "Jak nazywał się niemiecki plan ataku na Polskę?",
            odpowiedzi: ["Plan Barbarossa", "Plan Fall Weiss", "Plan Overlord"],
            poprawna: 1
        },
        {
            tresc: "W którym roku zakończyła się II wojna światowa?",
            odpowiedzi: ["1945", "1940", "1950"],
            poprawna: 0
        }
    ];

    let numer = 0;
    let punkty = 0;

    function pokazPytanie() {
        $("#question").text((numer + 1) + ". " + pytania[numer].tresc);
        $("#answers").empty();

        for (let i = 0; i < pytania[numer].odpowiedzi.length; i++) {
            $("#answers").append(`
                <label class="answer">
                    <input type="radio" name="odp" value="${i}">
                    ${pytania[numer].odpowiedzi[i]}
                </label>
            `);
        }
    }

    $("#next").click(function() {
        const wybrana = $("input[name='odp']:checked").val();

        if (wybrana === undefined) {
            alert("Wybierz odpowiedź!");
            return;
        }

        if (parseInt(wybrana) === pytania[numer].poprawna) {
            punkty++;
        }

        numer++;

        if (numer < pytania.length) {
            pokazPytanie();
        } else {
            pokazWynik();
        }
    });

    function pokazWynik() {
        $("#question-box").hide();
        $("#summary").show();

        $("#result").text(punkty + " / " + pytania.length);

        if (punkty === pytania.length) {
            $("#comment").text("Świetnie! Znasz historię bardzo dobrze!");
        } else if (punkty >= 3) {
            $("#comment").text("Nieźle! Masz podstawową wiedzę o II wojnie światowej.");
        } else {
            $("#comment").text("Spróbuj jeszcze raz – warto utrwalić wiadomości.");
        }
    }

    $("#restart").click(function() {
        numer = 0;
        punkty = 0;
        $("#summary").hide();
        $("#question-box").show();
        pokazPytanie();
    });

    pokazPytanie();
});
