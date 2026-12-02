(() => {
  const multipleChoice = (lesson, sourceNumber, title, choices, correct) => ({
    id: `httt-${lesson}-${sourceNumber}`,
    lesson,
    sourceNumber,
    type: "mcq",
    title,
    options: choices.map((text, index) => ({ text, correct: Array.isArray(correct) ? correct.includes(index) : index === correct }))
  });
  const fillIn = (lesson, sourceNumber, title, answers) => ({
    id: `httt-${lesson}-${sourceNumber}`,
    lesson,
    sourceNumber,
    type: "fill-in",
    title,
    answers
  });
  const matching = (lesson, sourceNumber, title, prompts, choices, solution) => ({
    id: `httt-${lesson}-${sourceNumber}`,
    lesson,
    sourceNumber,
    type: "matching",
    title,
    prompts,
    choices,
    solution
  });
  const dragDrop = (lesson, sourceNumber, title, items, targets, solution) => ({
    id: `httt-${lesson}-${sourceNumber}`,
    lesson,
    sourceNumber,
    type: "drag-drop",
    title,
    items,
    targets,
    solution
  });

  window.quizCourses.push({
    id: "he-thong-thong-tin-quan-ly",
    title: "Hệ thống thông tin quản lý",
    description: "Ôn tập khái niệm, thành phần và ứng dụng của hệ thống thông tin quản lý qua 9 bài.",
    unitCount: 9,
    questionsByLesson: {
      "1": [
        multipleChoice(1, 1, "Khái niệm nào sau đây mô tả đúng dữ liệu?", [
          "Các số liệu, sự kiện thô chưa được xử lý",
          "Thông tin đã được xử lý của tổ chức",
          "Báo cáo ra quyết định của lãnh đạo",
          "Các kết luận quản lý"
        ], 0),
        multipleChoice(1, 2, "Đâu KHÔNG phải đặc trưng của thông tin có giá trị?", [
          "Tính chính xác",
          "Tính kinh tế",
          "Tính đầy đủ",
          "Tính phức tạp"
        ], 3),
        multipleChoice(1, 3, "Dữ liệu có thể tồn tại ở dạng nào?", [
          "Dạng chữ",
          "Dạng số",
          "Dạng chữ và dạng số",
          "Không có đáp án nào đúng"
        ], 2),
        multipleChoice(1, 4, "Vai trò chính của thông tin trong hệ thống là gì?", [
          "Tạo mẫu biểu và báo cáo",
          "Hỗ trợ ra quyết định và điều hành tổ chức",
          "Chỉ lưu trữ dữ liệu an toàn",
          "Tăng khối lượng công việc"
        ], 1),
        multipleChoice(1, 6, "Các phần tử của một hệ thống bao gồm những gì?", [
          "Yếu tố đầu vào và đầu ra",
          "Kho dữ liệu và giao diện",
          "Môi trường và tiến trình gia tăng giá trị",
          "Tất cả các đáp án trên"
        ], 3),
        multipleChoice(1, 10, "Một tổ chức thường được chia thành mấy mức quản lý?", [
          "Hai",
          "Ba",
          "Bốn",
          "Năm"
        ], 1),
        multipleChoice(1, 16, "Thông tin được hiểu là gì?", [
          "Dữ liệu chưa được xử lý",
          "Các số liệu thu thập hằng ngày",
          "Dữ liệu đã xử lý và có ý nghĩa với người sử dụng",
          "Thông tin không có mục đích sử dụng"
        ], 2),
        multipleChoice(1, 17, "Đặc trưng nào góp phần tạo nên thông tin có giá trị?", [
          "Tính tin cậy",
          "Tính phù hợp",
          "Tính kịp thời",
          "Tất cả các đáp án trên"
        ], 3),
        multipleChoice(1, 20, "Khi chủ sở hữu nắm phần lớn quyền lực và trách nhiệm chiến lược, tổ chức thường có cấu trúc nào?", [
          "Quan chế chuyên môn",
          "Hành chính",
          "Đơn giản",
          "Phân quyền"
        ], 2),
        multipleChoice(1, 27, "Thông tin thiếu chính xác hoặc không đầy đủ có thể dẫn đến hậu quả nào?", [
          "Ra quyết định đúng đắn hơn",
          "Đưa ra dự báo sai trong tương lai",
          "Luôn có giá trị sử dụng cao",
          "Tự động tạo kế hoạch phù hợp"
        ], 1),
        matching(1, 31, "Ghép các đặc điểm vào đúng nhóm dữ liệu hoặc thông tin.", [
          "Phục vụ ra quyết định",
          "Được tổ chức và xử lý từ dữ liệu",
          "Có ý nghĩa trong quản lý",
          "Chưa được xử lý",
          "Thường chưa mang lại giá trị sử dụng",
          "Có thể ở dạng văn bản hoặc số"
        ], ["Thông tin", "Dữ liệu"], [0, 0, 0, 1, 1, 1]),
        matching(1, 33, "Ghép vai trò của thông tin với chức năng quản lý tương ứng.", [
          "Phân bố nguồn lực hiệu quả",
          "So sánh kết quả thực hiện với kế hoạch",
          "Làm cơ sở minh chứng hoặc kiểm tra"
        ], ["Lập kế hoạch", "Kiểm soát", "Ghi nhận giao dịch"], [0, 1, 2]),
        matching(1, 38, "Ghép người quản lý với cấp độ tương ứng.", [
          "Tổng giám đốc",
          "Trưởng phòng tài chính",
          "Đốc công sản xuất"
        ], ["Chiến lược", "Chiến thuật", "Tác nghiệp"], [0, 1, 2]),
        dragDrop(1, 43, "Xếp các ví dụ vào nhóm dữ liệu hoặc thông tin.", [
          "Số đơn hàng bán được trong ngày hôm qua",
          "Danh sách các mặt hàng chưa được xử lý",
          "Biểu đồ doanh số từng khu vực"
        ], ["Dữ liệu", "Thông tin"], [0, 0, 1]),
        dragDrop(1, 44, "Xếp mô tả vào loại hệ thống tương ứng.", [
          "Có phản hồi và kiểm soát",
          "Có khả năng thích nghi với môi trường",
          "Không trao đổi với môi trường bên ngoài"
        ], ["Hệ thống có điều khiển", "Hệ thống thích nghi", "Hệ thống đóng"], [0, 1, 2]),
        fillIn(1, 32, "______ là quá trình tổ chức, xử lý và trình bày dữ liệu nhằm tạo giá trị sử dụng trong quản lý.", ["xử lý thông tin"]),
        fillIn(1, 34, "Thông tin không kịp thời sẽ mất đi giá trị ______ đối với việc ra quyết định.", ["cần thiết", "hữu ích"])
      ],
      "2": [
        multipleChoice(2, 1, "Mục đích chính của thông tin phản hồi trong hệ thống thông tin là gì?", [
          "Tạo báo cáo cho cổ đông",
          "Lưu trữ dữ liệu để dùng sau",
          "Thu thập dữ liệu đầu vào",
          "Điều chỉnh hoạt động nhập liệu và xử lý khi có lỗi"
        ], 3),
        multipleChoice(2, 2, "Hệ thống thông tin cấp quản lý chủ yếu phục vụ mục đích nào?", [
          "Chia sẻ mạng xã hội",
          "Quản lý thanh toán",
          "Quản lý khách hàng mục tiêu",
          "Hỗ trợ quyết định chính xác và hiệu quả"
        ], 3),
        multipleChoice(2, 3, "Khả năng hoạt động ổn định liên tục mà không gặp sự cố được gọi là gì?", [
          "Bảo mật",
          "Hiệu suất",
          "Tin cậy",
          "Khả năng mở rộng"
        ], 2),
        multipleChoice(2, 5, "Hệ thống thông tin thu thập dữ liệu nào từ môi trường bên ngoài doanh nghiệp?", [
          "Kế hoạch nội bộ",
          "Doanh thu và lợi nhuận",
          "Hoạt động sản xuất nội bộ",
          "Chính sách chính phủ và nhu cầu khách hàng"
        ], 3),
        multipleChoice(2, 8, "Hệ thống thông tin hỗ trợ quyết định chiến lược như thế nào?", [
          "Giảm nhu cầu thu thập dữ liệu thị trường",
          "Chỉ quản lý chính sách nội bộ",
          "Cung cấp thông tin để phân tích các kịch bản và chiến lược",
          "Chỉ tạo báo cáo hằng ngày"
        ], 2),
        multipleChoice(2, 10, "Mô hình logic của hệ thống thông tin mô tả điều gì?", [
          "Phương tiện được sử dụng",
          "Địa điểm xử lý dữ liệu",
          "Hệ thống làm gì",
          "Thời điểm xử lý dữ liệu"
        ], 2),
        multipleChoice(2, 12, "Mô hình nào có độ ổn định cao nhất?", [
          "Mô hình logic",
          "Mô hình vật lý trong",
          "Cả ba mô hình",
          "Mô hình vật lý ngoài"
        ], 0),
        multipleChoice(2, 16, "Khái niệm nào mô tả đúng một hệ thống?", [
          "Tập hợp các yếu tố độc lập",
          "Tập hợp yếu tố không có mục tiêu",
          "Tập hợp các yếu tố tương tác để thực hiện mục tiêu",
          "Tập hợp ngẫu nhiên các yếu tố"
        ], 2),
        multipleChoice(2, 17, "Vì sao đầu vào của hệ thống thông tin quan trọng?", [
          "Vì đầu vào trực tiếp chuyển dữ liệu thành thông tin",
          "Vì cung cấp dữ liệu thô cần cho xử lý và tạo thông tin",
          "Vì chỉ dùng để tạo báo cáo",
          "Vì lưu trữ kết quả cuối cùng"
        ], 1),
        multipleChoice(2, 24, "Trong mô hình logic quản lý kho, yếu tố nào không được quan tâm?", [
          "Báo cáo hàng tồn kho",
          "Quy trình xử lý đặt hàng",
          "Dữ liệu hàng tồn kho",
          "Địa điểm lưu trữ hàng hóa"
        ], 3),
        multipleChoice(2, 26, "Yếu tố nào KHÔNG phải tiêu chuẩn đánh giá hệ thống thông tin?", [
          "Tích hợp dữ liệu",
          "Bảo mật",
          "Hiệu suất",
          "Xu hướng thị trường"
        ], 3),
        multipleChoice(2, 28, "Thành phần nào KHÔNG thuộc các bộ phận cơ bản của CBIS?", [
          "Phần cứng",
          "Phần mềm",
          "Thủ tục",
          "Ngành nghề"
        ], 3),
        multipleChoice(2, 32, "Dữ liệu trong hệ thống thông tin là gì?", [
          "Quy trình vận hành",
          "Báo cáo do hệ thống tạo ra",
          "Sự kiện hoặc số liệu thô chưa qua xử lý",
          "Thông tin đã xử lý"
        ], 2),
        multipleChoice(2, 36, "MIS hỗ trợ nhà quản lý ra quyết định bằng cách nào?", [
          "Tự động thực hiện mọi giao dịch",
          "Chỉ thu thập dữ liệu bên ngoài",
          "Thay thế nhà quản lý",
          "Cung cấp báo cáo tổng hợp và phân tích dữ liệu"
        ], 3)
      ],
      "3": [
        multipleChoice(3, 1, "Dữ liệu đầu vào của HTTT quản lý có nguồn gốc từ đâu?", [
          "Chỉ từ bên trong tổ chức",
          "Chỉ từ nhà cung cấp",
          "Chỉ từ bên ngoài tổ chức",
          "Cả bên trong và bên ngoài tổ chức"
        ], 3),
        multipleChoice(3, 2, "Báo cáo siêu liên kết là gì?", [
          "Báo cáo chỉ gồm dữ liệu thô",
          "Báo cáo hàng tuần",
          "Báo cáo chỉ có biểu đồ",
          "Báo cáo cho phép truy xuất đến dữ liệu chi tiết"
        ], 3),
        multipleChoice(3, 3, "Báo cáo định kỳ được lập như thế nào?", [
          "Khi xảy ra sự kiện đặc biệt",
          "Để giải thích tình huống bất thường",
          "Theo chu kỳ đều đặn",
          "Chỉ theo yêu cầu"
        ], 2),
        multipleChoice(3, 5, "HTTT quản lý thường cung cấp nhóm báo cáo nào?", [
          "Chỉ báo cáo tài chính",
          "Cá nhân, nhóm, tổ chức",
          "Định kỳ, theo yêu cầu, ngoại lệ, siêu liên kết",
          "Chỉ báo cáo ngày, tuần, tháng"
        ], 2),
        multipleChoice(3, 6, "Báo cáo ngoại lệ được lập trong trường hợp nào?", [
          "Khi cần thông tin chi tiết",
          "Khi hệ thống gặp sự cố",
          "Khi có tình huống bất thường",
          "Theo chu kỳ"
        ], 2),
        multipleChoice(3, 9, "Nhân viên cần xem tồn kho của một mặt hàng cụ thể. Loại báo cáo nào phù hợp?", [
          "Báo cáo siêu liên kết",
          "Báo cáo ngoại lệ",
          "Báo cáo định kỳ",
          "Báo cáo theo yêu cầu"
        ], 3),
        multipleChoice(3, 12, "Vì sao HTTT quản lý cần đầy đủ chức năng?", [
          "Để có giao diện đẹp",
          "Để có tốc độ xử lý nhanh",
          "Để có dung lượng lưu trữ lớn",
          "Để đáp ứng tất cả chức năng tổ chức yêu cầu"
        ], 3),
        multipleChoice(3, 13, "Vì sao HTTT quản lý cần thích nghi và mềm dẻo?", [
          "Để có giao diện đẹp",
          "Để tăng khả năng lưu trữ",
          "Để tăng tốc độ xử lý",
          "Để điều chỉnh theo yêu cầu và hoàn cảnh mới"
        ], 3),
        multipleChoice(3, 18, "HTTT quản lý tích hợp các hệ thống chuyên chức năng bằng cách nào?", [
          "Chỉ sử dụng phần mềm kế toán",
          "Tăng nhân viên IT",
          "Chia sẻ cơ sở dữ liệu",
          "Thuê ngoài dịch vụ"
        ], 2),
        multipleChoice(3, 20, "Tính an toàn giúp HTTT quản lý tránh được điều gì?", [
          "Khả năng lưu trữ thấp",
          "Giao diện không thân thiện",
          "Tốc độ xử lý chậm",
          "Tấn công bên ngoài và truy cập trái phép"
        ], 3),
        multipleChoice(3, 23, "Báo cáo theo yêu cầu là gì?", [
          "Báo cáo hàng tháng",
          "Báo cáo bằng ngôn ngữ lập trình",
          "Báo cáo lập theo yêu cầu cụ thể của nhà quản lý",
          "Báo cáo tự động khi có bất thường"
        ], 2),
        multipleChoice(3, 31, "Đặc tính nào thường có ở TPS dựa trên máy tính? (Chọn 2)", [
          "Thao tác trên dữ liệu chi tiết",
          "Có khả năng dự báo",
          "Liên kết chặt với quy trình chuẩn",
          "Tập trung phân tích chiến lược"
        ], [0, 2]),
        multipleChoice(3, 35, "Mục đích chính của TPS là gì? (Chọn 2)", [
          "Duy trì tính đúng đắn và tức thời",
          "Tạo báo cáo chiến lược",
          "Tự động xử lý dữ liệu",
          "Hỗ trợ quyết định cấp cao"
        ], [0, 2]),
        matching(3, 39, "Ghép ví dụ với loại báo cáo định kỳ.", [
          "Báo cáo tuần",
          "Báo cáo ngày"
        ], ["Báo cáo định kỳ", "Báo cáo siêu liên kết", "Báo cáo theo yêu cầu"], [0, 0])
      ],
      "4": [
        multipleChoice(4, 1, "Loại máy tính nào phù hợp cho dự báo thời tiết và mô phỏng hạt nhân?", [
          "Máy tính bảng",
          "Siêu máy tính",
          "Máy tính xách tay",
          "Máy tính để bàn"
        ], 1),
        multipleChoice(4, 2, "Thiết bị quét mã vạch là loại thiết bị nào?", [
          "Bộ nhớ ngoài",
          "Thiết bị xuất",
          "Thiết bị nhập",
          "Bộ nhớ trong"
        ], 2),
        multipleChoice(4, 5, "Camera giám sát trong một đô thị lớn nên dùng loại mạng nào?", [
          "Internet",
          "LAN",
          "MAN",
          "WAN"
        ], 2),
        multipleChoice(4, 7, "Đâu KHÔNG phải phần mềm ứng dụng?", [
          "Phần mềm diệt virus",
          "Microsoft Excel",
          "Microsoft PowerPoint",
          "Adobe Photoshop"
        ], 0),
        multipleChoice(4, 12, "Dữ liệu phát sinh từ giao dịch hằng ngày của doanh nghiệp là gì?", [
          "Dữ liệu giao dịch",
          "Dữ liệu khách hàng",
          "Dữ liệu nhân sự",
          "Dữ liệu chiến lược"
        ], 0),
        multipleChoice(4, 16, "Đâu KHÔNG phải thiết bị nhập?", [
          "Bàn phím",
          "Microphone",
          "Máy quét",
          "Loa"
        ], 3),
        multipleChoice(4, 17, "Máy tính nào thường dùng cho đặt vé máy bay và hệ thống doanh nghiệp lớn?", [
          "Máy tính bảng",
          "Máy tính lớn",
          "Máy tính xách tay",
          "Máy tính để bàn"
        ], 1),
        multipleChoice(4, 20, "OS là viết tắt của cụm từ nào?", [
          "Open Services",
          "Operating System",
          "Open Source",
          "Opening System"
        ], 1),
        multipleChoice(4, 28, "Phần mềm phân tích dữ liệu có khả năng nào?", [
          "Bảo vệ hệ thống khỏi tấn công",
          "Đáp ứng riêng yêu cầu của một người dùng",
          "Hỗ trợ quản lý dự án",
          "Phân tích, khai phá và trực quan hóa dữ liệu"
        ], 3),
        matching(4, 32, "Ghép phần mềm với chức năng điển hình.", [
          "Phần mềm ứng dụng",
          "Phần mềm phân tích dữ liệu",
          "DBMS",
          "Phần mềm bảo mật"
        ], [
          "Thực hiện nhiệm vụ người dùng yêu cầu",
          "Trực quan hóa thông tin để ra quyết định",
          "Quản lý truy xuất dữ liệu",
          "Ngăn chặn truy cập trái phép"
        ], [0, 1, 2, 3]),
        matching(4, 34, "Ghép hoạt động với loại dữ liệu phù hợp.", [
          "Quản lý nhân viên",
          "Phân tích xu hướng tiêu dùng",
          "Ra quyết định đầu tư dài hạn",
          "Theo dõi lượng hàng trong kho"
        ], ["Dữ liệu nhân sự", "Dữ liệu thị trường", "Dữ liệu chiến lược", "Dữ liệu sản phẩm"], [0, 1, 2, 3]),
        dragDrop(4, 38, "Xếp loại máy tính vào mục đích sử dụng tương ứng.", [
          "Làm việc văn phòng, học tập cá nhân",
          "Xử lý giao dịch ngân hàng, đặt vé máy bay",
          "Thiết bị cầm tay, kiểm kho hàng hóa",
          "Dự báo thời tiết, mô phỏng hạt nhân"
        ], ["Máy tính cá nhân", "Máy tính lớn", "PDA", "Siêu máy tính"], [0, 1, 2, 3]),
        matching(4, 42, "Ghép loại dữ liệu với đặc điểm nổi bật.", [
          "Dữ liệu tích hợp",
          "Dữ liệu hoạt động",
          "Dữ liệu rủi ro"
        ], [
          "Tổng hợp từ nhiều nguồn",
          "Liên quan tới hiệu suất và tình trạng thiết bị",
          "Dùng để dự báo và phòng ngừa sự cố"
        ], [0, 1, 2]),
        matching(4, 43, "Ghép loại bộ nhớ với đặc điểm.", [
          "ROM",
          "RAM",
          "Bộ nhớ ngoài"
        ], [
          "Lưu giữ dữ liệu ngay cả khi mất điện",
          "Mất dữ liệu khi mất nguồn điện",
          "Di động, lưu trữ dung lượng lớn"
        ], [0, 1, 2]),
        fillIn(4, 35, "Dữ liệu tạo ra từ hoạt động bán hàng, nhập hàng, thanh toán gọi là dữ liệu ______.", ["giao dịch"])
      ],
      "5": [
        multipleChoice(5, 1, "Giai đoạn nào trong chu trình TPS giúp đảm bảo dữ liệu lưu giữ chính xác và cập nhật?", [
          "Hiệu chỉnh dữ liệu",
          "Kiểm tra dữ liệu",
          "Lưu trữ dữ liệu",
          "Thu thập dữ liệu"
        ], 2),
        multipleChoice(5, 3, "TPS hỗ trợ hoạt động tác nghiệp chủ yếu bằng cách nào?", [
          "Phát triển chiến lược kinh doanh",
          "Quản lý nhân sự",
          "Phân tích thị trường",
          "Tự động hóa quy trình nghiệp vụ và ghi nhận giao dịch"
        ], 3),
        multipleChoice(5, 4, "Vì sao xử lý thời gian thực thường tốn kém hơn xử lý theo lô?", [
          "Hệ thống phức tạp hơn và cần kết nối liên tục",
          "Cần thêm nhân viên nhập dữ liệu",
          "Tốn nhiều thời gian xử lý",
          "Chỉ hoạt động ban đêm"
        ], 0),
        multipleChoice(5, 7, "Quyết định phi cấu trúc là gì?", [
          "Có một phần quy trình được xác định",
          "Có quy trình rõ ràng",
          "Có cấu trúc rõ ràng",
          "Quy trình và thông tin không thể xác định trước"
        ], 3),
        multipleChoice(5, 8, "DSS đặc biệt hỗ trợ người dùng giải quyết loại bài toán nào?", [
          "Chỉ bài toán có cấu trúc",
          "Bài toán nửa cấu trúc",
          "Chỉ quản lý cơ sở dữ liệu",
          "Chỉ bài toán hoàn toàn cấu trúc"
        ], 1),
        multipleChoice(5, 9, "Quyết định có cấu trúc có đặc điểm nào?", [
          "Quy trình rõ ràng và thông số xác định trước",
          "Chỉ một phần quy trình xác định",
          "Không thể xác định quy trình",
          "Không có quy trình rõ ràng"
        ], 0),
        multipleChoice(5, 12, "DSS có thể được phân loại theo tiêu chí nào?", [
          "Hướng giao tiếp, dữ liệu, tài liệu, tri thức và mô hình",
          "Hướng giao diện, dữ liệu và phần mềm",
          "Hướng dữ liệu, phần cứng và phần mềm",
          "Hướng tài liệu, phần cứng và tri thức"
        ], 0),
        multipleChoice(5, 13, "Phân hệ nào giúp người dùng giao tiếp với DSS?", [
          "Hệ quản trị tri thức",
          "Hệ quản trị dữ liệu",
          "Hệ giao diện người dùng",
          "Hệ quản trị mô hình"
        ], 2),
        multipleChoice(5, 20, "Phân tích What-if là gì?", [
          "Phân tích kế hoạch ngắn hạn",
          "Phân tích báo cáo tài chính",
          "Phân tích quyết định có cấu trúc",
          "Phân tích tình huống giả định và thay đổi kết quả"
        ], 3),
        multipleChoice(5, 26, "TPS có mối quan hệ thế nào với MIS?", [
          "TPS chỉ hỗ trợ MIS khi có sự cố",
          "TPS và MIS không liên quan",
          "TPS cung cấp dữ liệu đầu vào cho MIS",
          "MIS cung cấp dữ liệu giao dịch cho TPS"
        ], 2),
        multipleChoice(5, 28, "Điểm khác biệt đúng giữa DSS và MIS là gì? (Chọn 2)", [
          "DSS hỗ trợ quyết định bán cấu trúc bằng mô hình và dữ liệu",
          "MIS tập trung cung cấp báo cáo định kỳ và so sánh",
          "MIS tập trung vào phân tích what-if",
          "DSS chỉ cung cấp báo cáo tài chính"
        ], [0, 1]),
        multipleChoice(5, 36, "TPS cần yêu cầu kỹ thuật nào sau đây? (Chọn 2)", [
          "An toàn chỉ phụ thuộc vào phân quyền",
          "Độ trễ cập nhật không quan trọng",
          "Xử lý khối lượng giao dịch lớn nhanh chóng",
          "Kiểm tra và hiệu chỉnh để đảm bảo chính xác"
        ], [2, 3]),
        fillIn(5, 38, "Mục đích chính của TPS là giảm chi phí giao dịch thông qua ______.", ["tự động hóa", "tự động hoá"])
      ],
      "6": [
        multipleChoice(6, 1, "Phân tích dữ liệu tài chính theo nhiều tiêu thức giúp nhà quản lý điều gì?", [
          "Quản lý nhân sự",
          "Giảm mọi rủi ro đầu tư",
          "Có cái nhìn toàn diện về hiệu suất tài chính",
          "Tối ưu chuỗi cung ứng"
        ], 2),
        multipleChoice(6, 2, "Chức năng của phân hệ dự báo tài chính là gì?", [
          "Kiểm tra tính xác thực báo cáo",
          "Theo dõi lợi nhuận và chi phí để điều chỉnh ngân sách",
          "Dự báo tăng trưởng để quản lý nhu cầu dòng tiền",
          "Quản lý tài sản để tối ưu lợi nhuận"
        ], 2),
        multipleChoice(6, 4, "Hệ thống thông tin tài chính được chia thành mấy mức?", [
          "Hai",
          "Ba",
          "Bốn",
          "Năm"
        ], 1),
        multipleChoice(6, 5, "Mức nào tập trung phân tích tình hình và dự báo tài chính dài hạn?", [
          "Điều hành",
          "Chiến lược",
          "Chiến thuật",
          "Tác nghiệp"
        ], 1),
        multipleChoice(6, 8, "Vì sao phiếu thu, chi và giấy báo ngân hàng là đầu vào quan trọng?", [
          "Theo dõi vay và trả nợ",
          "Đánh giá tín nhiệm khách hàng",
          "Ghi nhận giao dịch và cập nhật số dư tiền",
          "Xác định lãi suất phù hợp"
        ], 2),
        multipleChoice(6, 12, "Doanh nghiệp cần dự báo sự kiện tài chính trong tương lai nên dùng phần mềm nào?", [
          "Phần mềm thống kê và dự báo",
          "Phần mềm kiểm toán",
          "Phần mềm bảng tính",
          "Phần mềm kế toán cho doanh nghiệp nhỏ"
        ], 0),
        multipleChoice(6, 15, "Vì sao dự báo doanh thu cần dựa trên dự báo Marketing?", [
          "Quản lý quan hệ khách hàng",
          "Cung cấp dữ liệu xu hướng thị trường và nhu cầu",
          "Dự báo chi phí sản xuất",
          "Theo dõi biến động giá"
        ], 1),
        multipleChoice(6, 17, "Công cụ What-if giúp ích gì khi lãi suất thay đổi?", [
          "Loại bỏ hoàn toàn sự không chắc chắn",
          "Xây dựng chiến lược tài chính để giảm thiểu rủi ro",
          "Cung cấp kịch bản cố định",
          "Đảm bảo dòng tiền luôn ổn định"
        ], 1),
        multipleChoice(6, 18, "Phân hệ nào theo dõi và so sánh tình hình thu/chi với kế hoạch?", [
          "Hệ thống ngân sách",
          "Phân tích tình hình tài chính",
          "Quản lý vốn bằng tiền",
          "Dự toán vốn"
        ], 0),
        multipleChoice(6, 20, "Phân hệ nào theo dõi tổng hợp và chi tiết hàng bán, dịch vụ bán ra?", [
          "Kế toán tài sản cố định",
          "Kế toán bán hàng và công nợ phải thu",
          "Kế toán hàng tồn kho",
          "Kế toán vốn bằng tiền"
        ], 1),
        multipleChoice(6, 26, "Chức năng chính của hệ thống thông tin tài chính là gì?", [
          "Quản lý dữ liệu khách hàng",
          "Phân tích dữ liệu sản xuất",
          "Quản lý và kiểm soát hoạt động tài chính",
          "Điều hành nhân sự"
        ], 2),
        multipleChoice(6, 30, "Vì sao nên dùng phần mềm kế toán chuyên dụng thay vì bảng tính? (Chọn 2)", [
          "Tự động hóa quy trình và chuẩn hóa báo cáo",
          "Tích hợp nhiều nghiệp vụ kế toán và tài chính",
          "Giảm tương tác giữa các bộ phận",
          "Thiết kế giao diện tùy ý"
        ], [0, 1]),
        multipleChoice(6, 42, "Hệ thống thông tin tài chính chiến thuật giúp gì? (Chọn 2)", [
          "So sánh thực tế với ngân sách để điều chỉnh kế hoạch",
          "Cung cấp báo cáo tổng hợp cho quyết định trung hạn",
          "Tối ưu hóa sản phẩm mới",
          "Tự động gửi thông báo lương"
        ], [0, 1])
      ],
      "7": [
        multipleChoice(7, 1, "Hệ thống nào có thể cung cấp dữ liệu hữu ích cho HTTT Marketing?", [
          "HTTT sản xuất",
          "HTTT tài chính",
          "HTTT nguồn nhân lực",
          "Tất cả các hệ thống trên"
        ], 3),
        multipleChoice(7, 2, "Kế hoạch chiến lược Marketing cần thông tin nào?", [
          "Giá cả, khuyến mại, nhu cầu thị trường và kênh phân phối",
          "Chỉ thông tin nhân sự",
          "Chỉ dữ liệu kế toán",
          "Chỉ kế hoạch sản xuất"
        ], 0),
        multipleChoice(7, 4, "HTTT Marketing đánh giá hiệu quả chiến lược dựa trên điều gì?", [
          "Chấm công nhân viên",
          "Phản hồi khách hàng sau mua",
          "Quản lý kho",
          "Dữ liệu tài chính"
        ], 1),
        multipleChoice(7, 6, "HTTT Marketing chiến lược hỗ trợ quá trình nào?", [
          "Bán hàng qua điện thoại",
          "Lập kế hoạch và phát triển sản phẩm mới",
          "Soạn tài liệu hướng dẫn",
          "Email Marketing"
        ], 1),
        multipleChoice(7, 8, "Hệ thống thông tin dự báo bán hàng thuộc mức nào?", [
          "Chiến thuật",
          "Tác nghiệp",
          "Tất cả các mức",
          "Chiến lược"
        ], 3),
        multipleChoice(7, 12, "Phần mềm nào quản lý và phân tích dữ liệu khách hàng?", [
          "Phần mềm phân tích web",
          "Phần mềm Email Marketing",
          "Phần mềm CRM",
          "Phần mềm quản lý mạng xã hội"
        ], 2),
        multipleChoice(7, 19, "Muốn phân tích lưu lượng truy cập và hành vi người dùng trên website nên dùng gì?", [
          "Phần mềm quản lý mạng xã hội",
          "Phần mềm Email Marketing",
          "Phần mềm quản lý nội dung",
          "Phần mềm phân tích web"
        ], 3),
        multipleChoice(7, 21, "Doanh nghiệp có thể thu thập thông tin đối thủ cạnh tranh từ đâu?", [
          "Tài liệu Marketing",
          "Chương trình bán hàng của đối thủ",
          "Khách hàng cung cấp thông tin",
          "Tất cả các nguồn trên"
        ], 3),
        multipleChoice(7, 23, "Khi định giá sản phẩm, HTTT Marketing hỗ trợ phân tích yếu tố nào?", [
          "Tài sản cố định",
          "Chấm công",
          "Giá của đối thủ cạnh tranh",
          "Tất cả các đáp án trên"
        ], 2),
        multipleChoice(7, 26, "Nhiệm vụ của HTTT Marketing là gì?", [
          "Quản lý tài chính",
          "Quản lý nhân sự",
          "Kiểm soát chất lượng sản phẩm",
          "Hỗ trợ nhà quản lý phân tích thị trường"
        ], 3),
        matching(7, 29, "Ghép thành phần HTTT Marketing với vai trò.", [
          "Hệ thống báo cáo",
          "Hệ thống thông tin thị trường",
          "Hệ thống xử lý giao dịch"
        ], [
          "Cung cấp tổng hợp cho nhà quản lý",
          "Thu thập dữ liệu từ đối thủ, khách hàng",
          "Ghi nhận dữ liệu bán hàng, đơn hàng"
        ], [0, 1, 2]),
        matching(7, 30, "Ghép mức quản lý với hệ thống Marketing tương ứng.", [
          "Tác nghiệp",
          "Chiến lược",
          "Chiến thuật"
        ], [
          "Hệ thông tin hỏi đáp / thư trực tiếp",
          "Hệ thông tin khuyến mãi / định giá",
          "Hệ dự báo bán hàng / phát triển sản phẩm mới"
        ], [0, 2, 1]),
        matching(7, 42, "Ghép chức năng với hệ thống Marketing chiến lược.", [
          "Theo dõi hoạt động của đối thủ",
          "Dự đoán xu hướng tiêu dùng",
          "Phân tích sở thích khách hàng"
        ], [
          "Hệ thống theo dõi cạnh tranh",
          "Hệ thống dự báo bán hàng",
          "Hệ thống nghiên cứu thị trường"
        ], [0, 1, 2]),
        fillIn(7, 28, "HTTT Marketing giúp doanh nghiệp hiểu rõ ______.", ["nhu cầu và mong muốn của khách hàng"])
      ],
      "8": [
        multipleChoice(8, 1, "Vì sao hệ thống thông tin sản xuất cần dữ liệu từ kiểm tra chất lượng?", [
          "Phân chia nhân lực",
          "Lập kế hoạch sản xuất",
          "Thiết kế sản phẩm mới",
          "Theo dõi và báo cáo chất lượng sản phẩm"
        ], 3),
        multipleChoice(8, 2, "Vai trò của HTTT sản xuất trong kiểm soát quy trình là gì?", [
          "Thiết kế sản phẩm mới",
          "Cung cấp thông tin để lập kế hoạch và kiểm tra quy trình",
          "Đảm bảo nguyên vật liệu đạt chuẩn",
          "Theo dõi chi phí tài chính"
        ], 1),
        multipleChoice(8, 4, "Chức năng nào KHÔNG thuộc HTTT sản xuất?", [
          "Kiểm tra chất lượng sản phẩm",
          "Thiết kế sản phẩm và dịch vụ",
          "Theo dõi chi phí giá thành",
          "Dự đoán xu hướng thị trường"
        ], 3),
        multipleChoice(8, 6, "Hệ thống nào cung cấp mức dự trữ hiện tại và hóa đơn nguyên vật liệu?", [
          "Thiết kế và phát triển sản phẩm",
          "Quản trị nguyên vật liệu",
          "Thông tin lương",
          "Điều độ sản xuất"
        ], 1),
        multipleChoice(8, 7, "Mục đích chính của MRP là gì?", [
          "Xác định thời điểm và số lượng cần đặt mua",
          "Kiểm soát chất lượng",
          "Quản lý chi phí sản xuất",
          "Tối ưu mức dự trữ"
        ], 0),
        multipleChoice(8, 8, "Kỹ thuật điều độ nào phù hợp cho dự án lớn, phức tạp?", [
          "JIT",
          "Sơ đồ PERT",
          "MRP",
          "EOQ"
        ], 1),
        multipleChoice(8, 10, "Phương pháp nào phù hợp cho sản xuất không dự trữ?", [
          "JIT",
          "Kiểm tra chất lượng",
          "EOQ",
          "MRP"
        ], 0),
        multipleChoice(8, 14, "Công ty cần mô phỏng thiết kế sản phẩm và kiểm tra bản vẽ. Phần mềm nào phù hợp?", [
          "CAD",
          "CAM",
          "Bảng tính",
          "MRP"
        ], 0),
        multipleChoice(8, 19, "Hệ thống nào xác định EOQ để cân bằng chi phí đặt hàng và lưu trữ?", [
          "Quản trị và kiểm soát hàng dự trữ",
          "Thiết kế sản phẩm",
          "Điều độ sản xuất",
          "Kiểm tra chất lượng"
        ], 0),
        multipleChoice(8, 22, "Hệ thống nào duy trì dữ liệu các giai đoạn cung cấp nguyên vật liệu và hàng hóa?", [
          "Thông tin mua hàng",
          "Thông tin giao hàng",
          "Kiểm tra chất lượng",
          "Thông tin nhận hàng"
        ], 0),
        multipleChoice(8, 27, "Hệ thống nào hỗ trợ theo dõi và kiểm soát chi phí giá thành?", [
          "Thiết kế sản phẩm",
          "Kiểm tra chất lượng",
          "Phân chia nguồn nhân lực",
          "Thông tin tài chính"
        ], 3),
        multipleChoice(8, 34, "Một mục tiêu của hệ thống sản xuất là gì?", [
          "Tìm kiếm công nghệ mới",
          "Thiết kế sản phẩm và dịch vụ",
          "Cung cấp nguyên vật liệu và yếu tố sản xuất",
          "Tuyển dụng nhân lực"
        ], 2),
        matching(8, 29, "Ghép vai trò với phân hệ thông tin mua hàng.", [
          "Cung cấp cơ sở lựa chọn nhà cung cấp",
          "Duy trì dữ liệu đơn hàng và bảng giá nguyên vật liệu"
        ], ["Vai trò của hệ thống mua hàng", "Lập kế hoạch năng lực", "Thiết kế sản phẩm"], [0, 0]),
        fillIn(8, 11, "Phần mềm quản lý dự án có thể hỗ trợ tạo sơ đồ Gantt và ______.", ["pert", "PERT"])
      ],
      "9": [
        multipleChoice(9, 1, "Tổ chức muốn dự đoán nhu cầu nhân lực trong 5 năm. Phần mềm nào hữu ích nhất?", [
          "Phần mềm quản trị cơ sở dữ liệu",
          "Phần mềm thống kê",
          "Phần mềm quản trị thông tin nhân lực thông minh",
          "Phần mềm đào tạo trực tuyến"
        ], 2),
        multipleChoice(9, 2, "Báo cáo kế hoạch nguồn nhân lực có vai trò gì?", [
          "Theo dõi tiến độ dự án",
          "Dự đoán và lập kế hoạch phát triển nhân lực",
          "Đánh giá thị trường lao động",
          "Quản lý tài chính"
        ], 1),
        multipleChoice(9, 3, "HRMIS giúp tổ chức đưa ra quyết định nào?", [
          "Chiến lược tài chính",
          "Quản lý chuỗi cung ứng",
          "Tuyển chọn và đào tạo người lao động",
          "Xác định mục đích khách hàng"
        ], 2),
        multipleChoice(9, 4, "Muốn theo dõi số lượng và hiệu quả chương trình đào tạo, nên dùng phần mềm nào?", [
          "Quản trị cơ sở dữ liệu",
          "Quản trị thông tin nhân lực thông minh",
          "Thống kê",
          "Đào tạo trực tuyến"
        ], 3),
        multipleChoice(9, 7, "Dữ liệu đầu vào của HTTT nhân lực gồm những gì?", [
          "Chỉ giao dịch tài chính",
          "Chỉ dữ liệu nội bộ",
          "Dữ liệu khách hàng",
          "Dữ liệu nội bộ và bên ngoài tổ chức"
        ], 3),
        multipleChoice(9, 9, "Phần mềm nào chuyên dụng cho quản trị nhân lực?", [
          "Bảng tính",
          "Quản trị cơ sở dữ liệu",
          "Phần mềm quản trị nhân lực",
          "Phần mềm thống kê"
        ], 2),
        multipleChoice(9, 11, "HRMIS hỗ trợ quản lý lương nhân viên như thế nào?", [
          "Theo dõi doanh thu",
          "Lập kế hoạch Marketing",
          "Theo dõi lương, thưởng và phúc lợi",
          "Dự đoán nhu cầu khách hàng"
        ], 2),
        multipleChoice(9, 18, "Dữ liệu nào giúp xác định vị trí việc làm còn thiếu nhân lực?", [
          "Thông tin từ phòng ban về nhu cầu và yêu cầu công việc",
          "Báo cáo lương",
          "Hồ sơ ứng viên",
          "Đánh giá công việc hàng tháng"
        ], 0),
        multipleChoice(9, 19, "Hệ thống nào cung cấp thông tin về vị trí công việc còn thiếu nhân lực?", [
          "HTTT quản lý vị trí công việc",
          "HTTT quản lý người lao động",
          "HTTT đánh giá thực hiện công việc",
          "HTTT tuyển chọn nhân viên"
        ], 0),
        multipleChoice(9, 20, "Mục tiêu của phân tích và thiết kế công việc là gì?", [
          "Đánh giá chương trình đào tạo",
          "Xác định giá trị tương đối của công việc để trả lương công bằng",
          "Lập ngân sách tuyển dụng",
          "Phát triển chiến lược Marketing tuyển dụng"
        ], 1),
        multipleChoice(9, 25, "Nguồn dữ liệu nào giúp HRMIS định hướng tuyển dụng và phát triển nhân viên?", [
          "Kế hoạch chiến lược và chính sách kinh doanh",
          "Bảng chấm công",
          "Hồ sơ nhân sự",
          "Báo cáo lương và thưởng"
        ], 0),
        multipleChoice(9, 27, "Chức năng chính của HTTT quản trị nguồn nhân lực là gì?", [
          "Kiểm soát chất lượng sản phẩm",
          "Hỗ trợ nhà quản lý sử dụng nhân lực",
          "Quản lý sản xuất",
          "Quản lý tài chính"
        ], 1),
        multipleChoice(9, 30, "Văn bản điều hành của Nhà nước ảnh hưởng đến HRMIS như thế nào?", [
          "Cung cấp dữ liệu tiến độ công việc",
          "Cung cấp xu hướng thị trường lao động",
          "Xác định mục tiêu dài hạn",
          "Đưa ra quy định về bảo hiểm xã hội và chính sách lao động"
        ], 3)
      ]
    }
  });
})();
