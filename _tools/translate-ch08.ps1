$root = "D:\books\Software Design and Programing\Domain driven design tackling complexity in the heart of software\site\ch08"

function TranslateFile($filename, $translations) {
    $file = "$root\$filename"
    $content = Get-Content $file -Encoding UTF8 -Raw
    $old = "<!-- vi-pending -->"
    foreach ($vi in $translations) {
        $pos = $content.IndexOf($old)
        if ($pos -ge 0) { $content = $content.Substring(0, $pos) + $vi + $content.Substring($pos + $old.Length) }
    }
    # fix figcaptions
    $content = $content -replace '\(chưa dịch\) Principal payments are always distributed proportional to shares in the outstanding Loan\.', 'Các khoản thanh toán gốc luôn được phân phối tỉ lệ với phần chia trong Loan đang tồn đọng.'
    $content = $content -replace '\(chưa dịch\) Fee payments are always distributed proportionally to shares in the Facility\.', 'Các khoản phí luôn được phân phối tỉ lệ với phần chia trong Facility.'
    $content = $content -replace '\(chưa dịch\) An abstract model of shares', 'Model trừu tượng về phần chia'
    $content = $content -replace '\(chưa dịch\) A model that assumes lender shares are fixed', 'Model giả định phần chia của người cho vay là cố định'
    $content = $content -replace '<em>\(chưa dịch\)</em>', ''
    Set-Content $file -Value $content -Encoding UTF8 -NoNewline
    $remain = ([regex]::Matches($content, 'vi-pending')).Count
    Write-Host "${filename}: con $remain"
}

# a-decent-model-and-yet.md
TranslateFile "a-decent-model-and-yet.md" @(
    "Chúng tôi cảm thấy khá tốt. Bốn tháng trước, chúng tôi đang gặp rắc rối nghiêm trọng với một code base kế thừa hoàn toàn không thể vận hành, và từ đó chúng tôi đã vật lộn để đưa nó vào một MODEL-DRIVEN DESIGN mạch lạc.",
    "Model được phản ánh trong <FigRef figs=`"8.1`">Hình 8.1</FigRef> làm cho trường hợp phổ biến rất đơn giản. Loan Investment là đối tượng dẫn xuất biểu diễn khoản đóng góp của một nhà đầu tư cụ thể vào Loan, tỉ lệ với phần chia của họ trong Facility.",
    "Nhưng có những dấu hiệu đáng lo ngại. Chúng tôi liên tục vấp phải các yêu cầu bất ngờ làm phức tạp thiết kế. Một ví dụ điển hình là sự hiểu biết dần dần rằng các phần chia trong một Facility chỉ là hướng dẫn tham gia vào bất kỳ lần rút vốn (drawdown) cụ thể nào. Khi người vay yêu cầu số tiền, người dẫn đầu tổ hợp sẽ gọi tất cả các thành viên để lấy phần của họ.",
    "Khi được gọi, các nhà đầu tư thường đóng góp phần của mình, nhưng thường họ đàm phán với các thành viên khác và đầu tư ít hơn (hoặc nhiều hơn). Chúng tôi đã xử lý điều này bằng cách thêm Loan Adjustment vào model.",
    "Các tinh chỉnh như vậy cho phép chúng tôi theo kịp khi các quy tắc giao dịch ngày càng rõ ràng hơn. Nhưng độ phức tạp tăng lên, và chúng tôi dường như không hội tụ nhanh chóng về chức năng thực sự vững chắc.",
    "Đáng lo ngại hơn là những bất nhất làm tròn tinh tế mà chúng tôi không thể loại bỏ bằng các thuật toán ngày càng phức tạp. Đúng là trong một giao dịch 100 triệu đô, không ai quan tâm đến vài xu lẻ, nhưng các nhà băng không tin tưởng phần mềm không thể ghi lại một cách tỉ mỉ từng đồng xu — model được thay đổi dần để giải quyết vấn đề. Loan Adjustment theo dõi sai lệch so với phần chia mà người cho vay đã đồng ý ban đầu trong Facility.",
    "Hình 8.3 Một lần rút vốn được phân phối dựa trên phần chia Facility",
    "Hình 8.4 Người cho vay B từ chối tham gia lần rút vốn thứ hai.",
    "từng đồng xu đó. Chúng tôi bắt đầu nghi ngờ rằng những khó khăn của mình là triệu chứng của một vấn đề thiết kế cơ bản."
)

# the-breakthrough.md
TranslateFile "the-breakthrough.md" @(
    "Đột nhiên, trong một tuần, chúng tôi nhận ra điều sai. Model của chúng ta gắn kết Facility và Loan shares theo cách không phù hợp với nghiệp vụ. Nhận thức này có những hệ quả rộng rãi. Với sự đồng thuận nhiệt tình từ các chuyên gia nghiệp vụ — và tôi dám nói họ đang thắc mắc tại sao mất lâu vậy — chúng tôi phác thảo một model mới trên bảng trắng. Dù các chi tiết chưa hoàn chỉnh, chúng tôi biết đặc điểm then chốt của model mới: phần chia của Loan và của Facility có thể thay đổi độc lập với nhau. Với hiểu biết đó, chúng tôi đi qua nhiều kịch bản dùng hình ảnh trực quan của model mới trông như sau:",
    "Sơ đồ này nói rằng người vay đã chọn rút 50 triệu đô ban đầu từ 100 triệu đô được cam kết theo Facility. Ba người cho vay đóng góp phần của mình đúng tỉ lệ với phần chia Facility, dẫn đến Loan 50 triệu đô được chia cho các bên cho vay.",
    "Sau đó, trong Hình 8.4, người vay rút thêm 30 triệu đô, đưa Loan đang tồn đọng lên 80 triệu đô — vẫn trong giới hạn 100 triệu đô của Facility. Lần này, Công ty B chọn không tham gia, để Công ty A lấy thêm phần. Các phần chia của lần rút vốn phản ánh những lựa chọn đầu tư này. Khi các khoản rút vốn được cộng vào Loan, phần chia của Loan không còn tỉ lệ với phần chia của Facility nữa. Điều này rất phổ biến.",
    "Khi người vay trả nợ Loan, tiền được chia cho các bên cho vay theo phần chia của Loan, không phải Facility. Tương tự, các khoản thanh toán lãi cũng được chia theo phần chia Loan.",
    "Mặt khác, khi người vay trả phí cho đặc quyền có Facility sẵn sàng, tiền này được chia theo phần chia Facility, bất kể ai thực sự đã cho vay tiền. Loan không bị ảnh hưởng bởi các khoản thanh toán phí. Thậm chí có các kịch bản trong đó người cho vay giao dịch phần chia phí riêng biệt với phần chia lãi, v.v."
)

Write-Host "Done ch08 batch 1"
