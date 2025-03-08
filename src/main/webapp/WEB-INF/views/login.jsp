<div class="container">
    <h1>로그인</h1>
    <hr>

    <% if (request.getAttribute("errorMessage") != null) { %>
        <div style="color: red; font-weight: bold; margin-bottom: 15px;">
            <%= request.getAttribute("errorMessage") %>
        </div>
    <% } %>

</div>
